import { NextResponse } from 'next/server'
import type Stripe from 'stripe'
import { createStripeClient } from '@/lib/stripe'
import { createAdminClient } from '@/lib/supabase/admin'
import { sendBookingConfirmation } from '@/lib/booking-email'

export const runtime = 'nodejs'

export async function POST(request: Request) {
  const signature = request.headers.get('stripe-signature')
  const secret = process.env.STRIPE_WEBHOOK_SECRET
  if (!signature || !secret) return NextResponse.json({ error: 'Webhook is not configured' }, { status: 503 })

  let event: Stripe.Event
  try {
    const stripe = createStripeClient()
    event = stripe.webhooks.constructEvent(await request.text(), signature, secret)
  } catch {
    return NextResponse.json({ error: 'Invalid webhook signature' }, { status: 400 })
  }

  const admin = createAdminClient()

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object
    const bookingId = session.metadata?.booking_id ?? session.client_reference_id
    if (bookingId) {
      const { data: confirmed } = await admin.from('bookings').update({
        status: 'confirmed',
        payment_status: 'paid',
        stripe_payment_intent_id: typeof session.payment_intent === 'string' ? session.payment_intent : null,
        confirmed_at: new Date().toISOString(),
      }).eq('id', bookingId).neq('payment_status', 'paid')
        .select('booking_reference,contact_name,contact_email,tour_slug,travel_date,traveler_count,total_price_cents,currency')
        .maybeSingle()
      if (confirmed) {
        try { await sendBookingConfirmation(confirmed) } catch (error) { console.error('Booking email failed', error) }
      }
    }
  }

  if (event.type === 'checkout.session.expired') {
    const session = event.data.object
    const bookingId = session.metadata?.booking_id ?? session.client_reference_id
    if (bookingId) {
      const { data: booking } = await admin.from('bookings')
        .select('id,status,departure_id,traveler_count').eq('id', bookingId).single()
      if (booking && booking.status === 'pending_payment') {
        await admin.from('bookings').update({ status: 'expired', payment_status: 'failed' }).eq('id', booking.id)
        await admin.rpc('release_departure_capacity', {
          p_departure_id: booking.departure_id,
          p_traveler_count: booking.traveler_count,
        })
      }
    }
  }

  if (event.type === 'charge.refunded') {
    const charge = event.data.object
    const paymentIntent = typeof charge.payment_intent === 'string' ? charge.payment_intent : null
    if (paymentIntent) {
      await admin.from('bookings').update({ status: 'refunded', payment_status: 'refunded' })
        .eq('stripe_payment_intent_id', paymentIntent)
    }
  }

  return NextResponse.json({ received: true })
}

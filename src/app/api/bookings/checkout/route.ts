import { NextResponse, type NextRequest } from 'next/server'
import { z } from 'zod'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { createStripeClient } from '@/lib/stripe'
import { generateBookingRef } from '@/lib/utils'
import { tours } from '@/data'

const travelerSchema = z.object({
  full_name: z.string().trim().min(2).max(120),
  nationality: z.string().trim().min(2).max(80),
  date_of_birth: z.string().date(),
})

const checkoutSchema = z.object({
  departure_id: z.string().uuid(),
  contact_name: z.string().trim().min(2).max(120),
  contact_email: z.string().trim().toLowerCase().email(),
  contact_phone: z.string().trim().min(6).max(30),
  travelers: z.array(travelerSchema).min(1).max(20),
  special_requests: z.string().trim().max(1000).optional(),
})

export async function POST(request: NextRequest) {
  const auth = await createClient()
  const { data: { user } } = await auth.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Sign in before booking' }, { status: 401 })

  const parsed = checkoutSchema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) return NextResponse.json({ error: 'Check the traveler and contact details' }, { status: 400 })

  const admin = createAdminClient()
  const { data: departure, error: departureError } = await admin
    .from('departures').select('*').eq('id', parsed.data.departure_id).single()
  if (departureError || !departure) return NextResponse.json({ error: 'Departure not found' }, { status: 404 })

  const tour = tours.find(item => item.slug === departure.tour_slug)
  if (!tour) return NextResponse.json({ error: 'Tour catalog entry not found' }, { status: 409 })

  const travelerCount = parsed.data.travelers.length
  const totalCents = departure.price_per_person_cents * travelerCount
  const { error: reserveError } = await admin.rpc('reserve_departure_capacity', {
    p_departure_id: departure.id,
    p_traveler_count: travelerCount,
  })
  if (reserveError) return NextResponse.json({ error: 'This departure no longer has enough capacity' }, { status: 409 })

  const bookingReference = generateBookingRef()
  const expiresAt = new Date(Date.now() + 30 * 60 * 1000)
  const { data: booking, error: bookingError } = await admin.from('bookings').insert({
    user_id: user.id,
    tour_slug: tour.slug,
    departure_id: departure.id,
    booking_reference: bookingReference,
    status: 'pending_payment',
    travel_date: departure.starts_at.slice(0, 10),
    traveler_count: travelerCount,
    total_price: totalCents / 100,
    unit_price_cents: departure.price_per_person_cents,
    total_price_cents: totalCents,
    currency: departure.currency,
    travelers: parsed.data.travelers,
    contact_name: parsed.data.contact_name,
    contact_email: parsed.data.contact_email,
    contact_phone: parsed.data.contact_phone,
    special_requests: parsed.data.special_requests,
    payment_status: 'pending',
    checkout_expires_at: expiresAt.toISOString(),
  }).select('id').single()

  if (bookingError || !booking) {
    await admin.rpc('release_departure_capacity', { p_departure_id: departure.id, p_traveler_count: travelerCount })
    return NextResponse.json({ error: 'Could not create the booking' }, { status: 500 })
  }

  try {
    const stripe = createStripeClient()
    const origin = process.env.NEXT_PUBLIC_APP_URL ?? request.nextUrl.origin
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      customer_email: parsed.data.contact_email,
      client_reference_id: booking.id,
      expires_at: Math.floor(expiresAt.getTime() / 1000),
      success_url: `${origin}/booking/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/booking?tour=${tour.id}&departure=${departure.id}&travelers=${travelerCount}`,
      metadata: { booking_id: booking.id, booking_reference: bookingReference },
      line_items: [{
        quantity: travelerCount,
        price_data: {
          currency: departure.currency.toLowerCase(),
          unit_amount: departure.price_per_person_cents,
          product_data: { name: tour.title, description: departure.starts_at },
        },
      }],
    })
    await admin.from('bookings').update({ stripe_checkout_session_id: session.id }).eq('id', booking.id)
    return NextResponse.json({ checkout_url: session.url })
  } catch (error) {
    await admin.from('bookings').delete().eq('id', booking.id)
    await admin.rpc('release_departure_capacity', { p_departure_id: departure.id, p_traveler_count: travelerCount })
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Checkout is unavailable' }, { status: 503 })
  }
}

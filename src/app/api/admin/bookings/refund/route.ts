import { NextResponse } from 'next/server'
import { requireWritableAdminApi } from '@/lib/admin-auth'
import { createStripeClient } from '@/lib/stripe'
import { writeAdminAuditLog } from '@/lib/admin-audit'

export const runtime = 'nodejs'

export async function POST(request: Request) {
  const auth = await requireWritableAdminApi()
  if ('error' in auth) return auth.error

  const { bookingId, reason } = await request.json()
  if (!bookingId) return NextResponse.json({ error: 'Missing booking id' }, { status: 400 })

  const { data: booking, error } = await auth.admin
    .from('bookings')
    .select('id,status,payment_status,stripe_payment_intent_id,departure_id,traveler_count')
    .eq('id', bookingId)
    .single()

  if (error || !booking) return NextResponse.json({ error: error?.message ?? 'Booking not found' }, { status: 404 })
  if (booking.payment_status !== 'paid') return NextResponse.json({ error: 'Only paid bookings can be refunded' }, { status: 400 })
  if (!booking.stripe_payment_intent_id) return NextResponse.json({ error: 'Booking has no Stripe payment intent' }, { status: 400 })

  const stripe = createStripeClient()
  const refund = await stripe.refunds.create({
    payment_intent: booking.stripe_payment_intent_id,
    reason: reason === 'fraudulent' || reason === 'duplicate' || reason === 'requested_by_customer'
      ? reason
      : 'requested_by_customer',
  })

  await auth.admin.from('bookings').update({ status: 'refunded', payment_status: 'refunded' }).eq('id', booking.id)

  if (booking.departure_id) {
    await auth.admin.rpc('release_departure_capacity', {
      p_departure_id: booking.departure_id,
      p_traveler_count: booking.traveler_count,
    })
  }

  await writeAdminAuditLog(auth.admin, {
    adminId: auth.user.id,
    action: 'booking.refund',
    entityType: 'booking',
    entityId: booking.id,
    metadata: { refund_id: refund.id, reason },
  })

  return NextResponse.json({ refund })
}

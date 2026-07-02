import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { tours } from '@/data'

export async function GET(_request: Request, context: { params: Promise<{ reference: string }> }) {
  const auth = await createClient()
  const { data: { user } } = await auth.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { reference } = await context.params
  const admin = createAdminClient()
  const { data, error } = await admin.from('bookings')
    .select('booking_reference,status,payment_status,tour_slug,travel_date,traveler_count,total_price_cents,currency,departure:departures(starts_at,timezone),travelers,special_requests')
    .eq('booking_reference', reference).eq('user_id', user.id).single()
  if (error || !data) return NextResponse.json({ error: 'Booking not found' }, { status: 404 })
  return NextResponse.json({ booking: { ...data, tour: tours.find(item => item.slug === data.tour_slug) } })
}

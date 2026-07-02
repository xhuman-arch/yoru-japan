import { NextResponse, type NextRequest } from 'next/server'
import { z } from 'zod'
import { createClient } from '@/lib/supabase/server'

const querySchema = z.object({
  tour: z.string().min(1).max(120).optional(),
  date: z.string().date().optional(),
  travelers: z.coerce.number().int().min(1).max(20).default(1),
})

export async function GET(request: NextRequest) {
  const parsed = querySchema.safeParse(Object.fromEntries(request.nextUrl.searchParams))
  if (!parsed.success) return NextResponse.json({ error: 'Invalid availability query' }, { status: 400 })

  const supabase = await createClient()
  let query = supabase
    .from('departures')
    .select('id,tour_slug,starts_at,timezone,capacity,reserved_count,price_per_person_cents,currency,status,sales_close_at')
    .in('status', ['available', 'sold_out'])
    .gte('starts_at', new Date().toISOString())
  if (parsed.data.tour) query = query.eq('tour_slug', parsed.data.tour)
  if (parsed.data.date) {
    const start = new Date(`${parsed.data.date}T00:00:00+09:00`)
    const end = new Date(start.getTime() + 24 * 60 * 60 * 1000)
    query = query.gte('starts_at', start.toISOString()).lt('starts_at', end.toISOString())
  }
  const { data, error } = await query.order('starts_at').limit(500)

  if (error) return NextResponse.json({ error: 'Availability is temporarily unavailable' }, { status: 503 })

  return NextResponse.json({
    departures: (data ?? []).map(departure => ({
      ...departure,
      remaining: Math.max(0, departure.capacity - departure.reserved_count),
      can_book: departure.status === 'available'
        && departure.capacity - departure.reserved_count >= parsed.data.travelers,
    })),
  })
}

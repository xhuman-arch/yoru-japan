import { requireAdminApi } from '@/lib/admin-auth'

function csvValue(value: unknown) {
  const text = value == null ? '' : String(value)
  return `"${text.replace(/"/g, '""')}"`
}

export async function GET() {
  const auth = await requireAdminApi()
  if ('error' in auth) return auth.error

  const { data, error } = await auth.admin
    .from('bookings')
    .select('booking_reference,status,payment_status,travel_date,traveler_count,total_price,currency,contact_name,contact_email,tour_slug,created_at')
    .order('created_at', { ascending: false })

  if (error) return new Response(error.message, { status: 500 })

  const headers = [
    'reference',
    'status',
    'payment_status',
    'travel_date',
    'travelers',
    'total_price',
    'currency',
    'contact_name',
    'contact_email',
    'tour_slug',
    'created_at',
  ]

  const rows = (data ?? []).map(booking => [
    booking.booking_reference,
    booking.status,
    booking.payment_status,
    booking.travel_date,
    booking.traveler_count,
    booking.total_price,
    booking.currency,
    booking.contact_name,
    booking.contact_email,
    booking.tour_slug,
    booking.created_at,
  ].map(csvValue).join(','))

  return new Response([headers.join(','), ...rows].join('\n'), {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="yoru-bookings-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  })
}

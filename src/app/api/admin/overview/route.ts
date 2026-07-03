import { NextResponse } from 'next/server'
import { requireAdminApi } from '@/lib/admin-auth'

export async function GET() {
  const auth = await requireAdminApi()
  if ('error' in auth) return auth.error

  const [bookingsRes, usersRes, toursRes, recentRes] = await Promise.all([
    auth.admin.from('bookings').select('total_price, status'),
    auth.admin.from('users').select('id', { count: 'exact', head: true }),
    auth.admin.from('tours').select('id', { count: 'exact', head: true }),
    auth.admin
      .from('bookings')
      .select('*, tour:tours(title), user:users(full_name)')
      .order('created_at', { ascending: false })
      .limit(8),
  ])

  if (bookingsRes.error || usersRes.error || toursRes.error || recentRes.error) {
    return NextResponse.json({ error: 'Could not load admin overview' }, { status: 500 })
  }

  const bookings = bookingsRes.data ?? []
  const totalRevenue = bookings
    .filter(booking => booking.status !== 'cancelled' && booking.status !== 'refunded')
    .reduce((sum, booking) => sum + Number(booking.total_price ?? 0), 0)

  return NextResponse.json({
    totalRevenue,
    totalBookings: bookings.length,
    totalUsers: usersRes.count ?? 0,
    totalTours: toursRes.count ?? 0,
    recentBookings: recentRes.data ?? [],
  })
}

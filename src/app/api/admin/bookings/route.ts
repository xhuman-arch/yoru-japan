import { NextResponse } from 'next/server'
import { requireAdminApi, requireWritableAdminApi } from '@/lib/admin-auth'
import { writeAdminAuditLog } from '@/lib/admin-audit'

export async function GET() {
  const auth = await requireAdminApi()
  if ('error' in auth) return auth.error

  const { data, error } = await auth.admin
    .from('bookings')
    .select('*, tour:tours(title, cover_image, destination:destinations(name)), user:users(full_name, email)')
    .order('created_at', { ascending: false })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ bookings: data ?? [] })
}

export async function PATCH(request: Request) {
  const auth = await requireWritableAdminApi()
  if ('error' in auth) return auth.error

  const { id, status } = await request.json()
  if (!id || !status) return NextResponse.json({ error: 'Missing booking id or status' }, { status: 400 })

  const { data, error } = await auth.admin.from('bookings').update({ status }).eq('id', id).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })

  await writeAdminAuditLog(auth.admin, {
    adminId: auth.user.id,
    action: 'booking.status.update',
    entityType: 'booking',
    entityId: id,
    metadata: { status },
  })

  return NextResponse.json({ booking: data })
}

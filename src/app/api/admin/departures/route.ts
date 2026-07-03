import { NextResponse } from 'next/server'
import { requireAdminApi, requireWritableAdminApi } from '@/lib/admin-auth'
import { writeAdminAuditLog } from '@/lib/admin-audit'

export async function GET() {
  const auth = await requireAdminApi()
  if ('error' in auth) return auth.error

  const { data, error } = await auth.admin
    .from('departures')
    .select('*')
    .order('starts_at', { ascending: true })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ departures: data ?? [] })
}

export async function POST(request: Request) {
  const auth = await requireWritableAdminApi()
  if ('error' in auth) return auth.error

  const payload = await request.json()
  const { data, error } = await auth.admin.from('departures').insert(payload).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })

  await writeAdminAuditLog(auth.admin, {
    adminId: auth.user.id,
    action: 'departure.create',
    entityType: 'departure',
    entityId: data.id,
    metadata: { tour_slug: data.tour_slug, starts_at: data.starts_at },
  })

  return NextResponse.json({ departure: data })
}

export async function PATCH(request: Request) {
  const auth = await requireWritableAdminApi()
  if ('error' in auth) return auth.error

  const { id, ...payload } = await request.json()
  if (!id) return NextResponse.json({ error: 'Missing departure id' }, { status: 400 })

  const { data, error } = await auth.admin.from('departures').update(payload).eq('id', id).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })

  await writeAdminAuditLog(auth.admin, {
    adminId: auth.user.id,
    action: 'departure.update',
    entityType: 'departure',
    entityId: id,
    metadata: payload,
  })

  return NextResponse.json({ departure: data })
}

export async function DELETE(request: Request) {
  const auth = await requireWritableAdminApi()
  if ('error' in auth) return auth.error

  const { id } = await request.json()
  if (!id) return NextResponse.json({ error: 'Missing departure id' }, { status: 400 })

  const { error } = await auth.admin.from('departures').delete().eq('id', id)
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })

  await writeAdminAuditLog(auth.admin, {
    adminId: auth.user.id,
    action: 'departure.delete',
    entityType: 'departure',
    entityId: id,
  })

  return NextResponse.json({ ok: true })
}

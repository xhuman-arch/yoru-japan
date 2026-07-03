import { NextResponse } from 'next/server'
import { requireAdminApi, requireWritableAdminApi } from '@/lib/admin-auth'
import { writeAdminAuditLog } from '@/lib/admin-audit'

export async function GET() {
  const auth = await requireAdminApi()
  if ('error' in auth) return auth.error

  const { data, error } = await auth.admin.from('destinations').select('*').order('name')
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  return NextResponse.json({ destinations: data ?? [] })
}

export async function POST(request: Request) {
  const auth = await requireWritableAdminApi()
  if ('error' in auth) return auth.error

  const payload = await request.json()
  const { data, error } = await auth.admin.from('destinations').insert(payload).select().single()

  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  await writeAdminAuditLog(auth.admin, {
    adminId: auth.user.id,
    action: 'destination.create',
    entityType: 'destination',
    entityId: data.id,
    metadata: { slug: data.slug, name: data.name },
  })
  return NextResponse.json({ destination: data })
}

export async function PATCH(request: Request) {
  const auth = await requireWritableAdminApi()
  if ('error' in auth) return auth.error

  const { id, ...payload } = await request.json()
  if (!id) return NextResponse.json({ error: 'Missing destination id' }, { status: 400 })

  const { data, error } = await auth.admin.from('destinations').update(payload).eq('id', id).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  await writeAdminAuditLog(auth.admin, {
    adminId: auth.user.id,
    action: 'destination.update',
    entityType: 'destination',
    entityId: id,
    metadata: { slug: data.slug, name: data.name },
  })

  return NextResponse.json({ destination: data })
}

export async function DELETE(request: Request) {
  const auth = await requireWritableAdminApi()
  if ('error' in auth) return auth.error

  const { id } = await request.json()
  if (!id) return NextResponse.json({ error: 'Missing destination id' }, { status: 400 })

  const { error } = await auth.admin.from('destinations').delete().eq('id', id)
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  await writeAdminAuditLog(auth.admin, {
    adminId: auth.user.id,
    action: 'destination.delete',
    entityType: 'destination',
    entityId: id,
  })

  return NextResponse.json({ ok: true })
}

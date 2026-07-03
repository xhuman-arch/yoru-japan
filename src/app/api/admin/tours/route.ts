import { NextResponse } from 'next/server'
import { requireAdminApi, requireWritableAdminApi } from '@/lib/admin-auth'
import { writeAdminAuditLog } from '@/lib/admin-audit'
import { tours as localTours, destinations as localDestinations } from '@/data'

export async function GET() {
  const auth = await requireAdminApi()
  if ('error' in auth) return auth.error

  const [toursRes, destinationsRes] = await Promise.all([
    auth.admin.from('tours').select('*, destination:destinations(name)').order('created_at', { ascending: false }),
    auth.admin.from('destinations').select('id, name, name_ja').order('name'),
  ])

  if (toursRes.error || destinationsRes.error) {
    return NextResponse.json({ error: 'Could not load tours' }, { status: 500 })
  }

  const databaseTours = toursRes.data ?? []
  const databaseDestinations = destinationsRes.data ?? []

  const tours = databaseTours.length > 0
    ? databaseTours
    : localTours.map(tour => {
        const destination = localDestinations.find(item => item.id === tour.destination_id)
        return {
          id: tour.id,
          title: tour.title,
          slug: tour.slug,
          destination_id: tour.destination_id,
          category: tour.category,
          price_per_person: tour.price_per_person,
          cover_image: tour.cover_image,
          duration_days: tour.duration_days,
          max_group_size: tour.max_group_size,
          is_active: tour.is_active,
          destination: destination ? { name: destination.name } : null,
        }
      })

  const destinations = databaseDestinations.length > 0
    ? databaseDestinations
    : localDestinations.map(destination => ({
        id: destination.id,
        name: destination.name,
        name_ja: destination.name_ja,
      }))

  return NextResponse.json({ tours, destinations })
}

export async function POST(request: Request) {
  const auth = await requireWritableAdminApi()
  if ('error' in auth) return auth.error

  const payload = await request.json()
  const { data, error } = await auth.admin
    .from('tours')
    .insert(payload)
    .select('*, destination:destinations(name)')
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  await writeAdminAuditLog(auth.admin, {
    adminId: auth.user.id,
    action: 'tour.create',
    entityType: 'tour',
    entityId: data.id,
    metadata: { slug: data.slug, title: data.title },
  })
  return NextResponse.json({ tour: data })
}

export async function PATCH(request: Request) {
  const auth = await requireWritableAdminApi()
  if ('error' in auth) return auth.error

  const { id, ...payload } = await request.json()
  if (!id) return NextResponse.json({ error: 'Missing tour id' }, { status: 400 })

  const { data, error } = await auth.admin
    .from('tours')
    .update(payload)
    .eq('id', id)
    .select('*, destination:destinations(name)')
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  await writeAdminAuditLog(auth.admin, {
    adminId: auth.user.id,
    action: 'tour.update',
    entityType: 'tour',
    entityId: id,
    metadata: { slug: data.slug, title: data.title },
  })
  return NextResponse.json({ tour: data })
}

export async function DELETE(request: Request) {
  const auth = await requireWritableAdminApi()
  if ('error' in auth) return auth.error

  const { id } = await request.json()
  if (!id) return NextResponse.json({ error: 'Missing tour id' }, { status: 400 })

  const { error } = await auth.admin.from('tours').delete().eq('id', id)
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  await writeAdminAuditLog(auth.admin, {
    adminId: auth.user.id,
    action: 'tour.delete',
    entityType: 'tour',
    entityId: id,
  })

  return NextResponse.json({ ok: true })
}

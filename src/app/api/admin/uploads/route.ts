import { NextResponse } from 'next/server'
import { requireWritableAdminApi } from '@/lib/admin-auth'
import { writeAdminAuditLog } from '@/lib/admin-audit'

const BUCKET = 'admin-images'

export async function POST(request: Request) {
  const auth = await requireWritableAdminApi()
  if ('error' in auth) return auth.error

  const formData = await request.formData()
  const file = formData.get('file')
  const folder = String(formData.get('folder') ?? 'uploads').replace(/[^a-z0-9-]/gi, '-').toLowerCase()

  if (!(file instanceof File)) return NextResponse.json({ error: 'Missing image file' }, { status: 400 })
  if (!file.type.startsWith('image/')) return NextResponse.json({ error: 'Only image uploads are allowed' }, { status: 400 })
  if (file.size > 5 * 1024 * 1024) return NextResponse.json({ error: 'Max image size is 5MB' }, { status: 400 })

  const extension = file.name.split('.').pop()?.toLowerCase() ?? 'webp'
  const safeName = `${folder}/${crypto.randomUUID()}.${extension}`

  const { error } = await auth.admin.storage.from(BUCKET).upload(safeName, file, {
    contentType: file.type,
    upsert: false,
  })

  if (error) return NextResponse.json({ error: error.message }, { status: 400 })

  const { data } = auth.admin.storage.from(BUCKET).getPublicUrl(safeName)

  await writeAdminAuditLog(auth.admin, {
    adminId: auth.user.id,
    action: 'image.upload',
    entityType: 'storage',
    entityId: safeName,
    metadata: { bucket: BUCKET, url: data.publicUrl },
  })

  return NextResponse.json({ url: data.publicUrl, path: safeName })
}

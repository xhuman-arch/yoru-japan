import { NextResponse } from 'next/server'
import { requireAdminApi, isWritableAdminUser } from '@/lib/admin-auth'

export async function GET() {
  const auth = await requireAdminApi()
  if ('error' in auth) return auth.error

  return NextResponse.json({
    email: auth.user.email,
    readOnly: !isWritableAdminUser(auth.user),
  })
}

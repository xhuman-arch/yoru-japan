import { NextResponse } from 'next/server'
import { requireAdminApi } from '@/lib/admin-auth'

export async function GET() {
  const auth = await requireAdminApi()
  if ('error' in auth) return auth.error

  const { data, error } = await auth.admin.from('users').select('*').order('created_at', { ascending: false })
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  return NextResponse.json({ users: data ?? [] })
}

import 'server-only'

import { redirect } from 'next/navigation'
import { NextResponse } from 'next/server'
import { createClient as createServerSupabaseClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'

const DEMO_ADMIN_EMAIL = 'admin1@gmail.com'

export function isWritableAdminUser(user: { app_metadata?: Record<string, unknown> } | null | undefined) {
  return user?.app_metadata?.role === 'admin'
}

export function isReadOnlyAdminUser(user: { email?: string | null } | null | undefined) {
  return user?.email?.toLowerCase() === DEMO_ADMIN_EMAIL
}

export function isAdminUser(user: { app_metadata?: Record<string, unknown>; email?: string | null } | null | undefined) {
  return isWritableAdminUser(user) || isReadOnlyAdminUser(user)
}

export async function requireAdminPage() {
  const supabase = await createServerSupabaseClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/auth/login?redirectTo=/admin')
  if (!isAdminUser(user)) redirect('/')

  return user
}

export async function requireAdminApi() {
  const supabase = await createServerSupabaseClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { error: NextResponse.json({ error: 'Authentication required' }, { status: 401 }) }
  }

  if (!isAdminUser(user)) {
    return { error: NextResponse.json({ error: 'Admin access required' }, { status: 403 }) }
  }

  return { user, admin: createAdminClient() }
}

export async function requireWritableAdminApi() {
  const auth = await requireAdminApi()
  if ('error' in auth) return auth

  if (!isWritableAdminUser(auth.user)) {
    return { error: NextResponse.json({ error: 'This demo admin account is read-only' }, { status: 403 }) }
  }

  return auth
}

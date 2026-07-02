'use client'

import { useEffect } from 'react'
import type { User as SupabaseUser } from '@supabase/supabase-js'
import { createClient } from '@/lib/supabase/client'
import { useAuthStore } from '@/store'
import type { User } from '@/types'

const supabase = createClient()

function toAppUser(user: SupabaseUser): User {
  const metadata = user.user_metadata ?? {}
  return {
    id: user.id,
    email: user.email ?? '',
    full_name: metadata.full_name || user.email?.split('@')[0] || 'Traveler',
    avatar_url: metadata.avatar_url,
    phone: user.phone || undefined,
    nationality: metadata.nationality,
    role: user.app_metadata?.role === 'admin' ? 'admin' : 'user',
    created_at: user.created_at,
    updated_at: user.updated_at ?? user.created_at,
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { setUser, setLoading } = useAuthStore()

  useEffect(() => {
    let active = true
    supabase.auth.getUser().then(({ data }) => {
      if (!active) return
      setUser(data.user ? toAppUser(data.user) : null)
      setLoading(false)
    })
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ? toAppUser(session.user) : null)
      setLoading(false)
    })
    return () => {
      active = false
      listener.subscription.unsubscribe()
    }
  }, [setLoading, setUser])

  return children
}

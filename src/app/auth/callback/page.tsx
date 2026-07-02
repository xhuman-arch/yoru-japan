'use client'

import { Suspense, useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import type { EmailOtpType } from '@supabase/supabase-js'
import { createClient } from '@/lib/supabase/client'

const supabase = createClient()

function safeNext(value: string | null) {
  return value?.startsWith('/') && !value.startsWith('//') ? value : '/dashboard'
}

function AuthCallbackContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [error, setError] = useState('')

  useEffect(() => {
    async function confirm() {
      const next = safeNext(searchParams.get('next'))
      const code = searchParams.get('code')
      const tokenHash = searchParams.get('token_hash')
      const type = searchParams.get('type') as EmailOtpType | null
      const hash = new URLSearchParams(window.location.hash.replace(/^#/, ''))
      const accessToken = hash.get('access_token')
      const refreshToken = hash.get('refresh_token')

      let confirmationError: Error | null = null

      if (code) {
        const { error } = await supabase.auth.exchangeCodeForSession(code)
        confirmationError = error
      } else if (tokenHash && type) {
        const { error } = await supabase.auth.verifyOtp({ token_hash: tokenHash, type })
        confirmationError = error
      } else if (accessToken && refreshToken) {
        const { error } = await supabase.auth.setSession({
          access_token: accessToken,
          refresh_token: refreshToken,
        })
        confirmationError = error
      } else {
        confirmationError = new Error('The confirmation link does not contain a valid authentication token.')
      }

      if (confirmationError) {
        setError(confirmationError.message)
        return
      }

      router.replace(`${next}${next.includes('?') ? '&' : '?'}welcome=true`)
      router.refresh()
    }

    confirm()
  }, [router, searchParams])

  return (
    <main className="min-h-screen bg-yoru-black flex items-center justify-center px-6">
      <div className="w-full max-w-sm text-center">
        {error ? (
          <>
            <div className="w-14 h-14 rounded-full bg-yoru-pink/15 text-yoru-pink flex items-center justify-center mx-auto mb-5 text-xl">!</div>
            <h1 className="font-display text-3xl text-white mb-3">Confirmation failed</h1>
            <p role="alert" className="text-sm text-yoru-text-secondary mb-6">{error}</p>
            <Link href="/auth/register" className="text-sm text-yoru-blue hover:text-yoru-cyan transition-colors">
              Return to registration
            </Link>
          </>
        ) : (
          <>
            <div className="w-10 h-10 border-2 border-yoru-blue border-t-transparent rounded-full animate-spin mx-auto mb-5" />
            <h1 className="font-display text-3xl text-white mb-2">Confirming your email</h1>
            <p className="text-sm text-yoru-text-secondary">This will only take a moment…</p>
          </>
        )}
      </div>
    </main>
  )
}

export default function AuthCallbackPage() {
  return <Suspense fallback={<main className="min-h-screen bg-yoru-black shimmer" />}><AuthCallbackContent /></Suspense>
}

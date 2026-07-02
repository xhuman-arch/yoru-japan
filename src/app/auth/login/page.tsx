'use client'

import { Suspense, useState, useEffect } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { Eye, EyeOff, ArrowRight, AlertCircle, CheckCircle } from 'lucide-react'
import { Button } from '@/components/shared'
function safeRedirect(value: string | null) {
  return value?.startsWith('/') && !value.startsWith('//') ? value : '/dashboard'
}

function LoginPageContent() {
  const searchParams = useSearchParams()

  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading,  setLoading]  = useState(false)
  const [error,    setError]    = useState('')
  const [info,     setInfo]     = useState('')

  // Show success message if coming from email confirmation
  useEffect(() => {
    const confirmed = searchParams.get('confirmed')
    if (confirmed === 'true') {
      setInfo('Email confirmed! You can now sign in.')
    }
    const authError = searchParams.get('error')
    if (authError === 'otp_expired') {
      setError('This confirmation link has already been used or has expired. Request a fresh email below.')
    } else if (authError === 'access_denied') {
      setError('Email confirmation was denied. Request a fresh confirmation email.')
    } else if (authError === 'confirmation_failed') {
      setError('We could not confirm this link. Make sure the localhost callback URL is allowed in Supabase.')
    }
  }, [searchParams])

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    setInfo('')

    const normalizedEmail = email.trim().toLowerCase()
    if (!normalizedEmail || password.length < 6) {
      setError('Enter a valid email and password.')
      setLoading(false)
      return
    }

    try {
      const controller = new AbortController()
      const timeout = window.setTimeout(() => controller.abort(), 15000)
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: normalizedEmail, password }),
        signal: controller.signal,
      })
      window.clearTimeout(timeout)
      const result = await response.json()

      if (!response.ok) {
        setError(result.error ?? 'Unable to sign in right now.')
        return
      }

      const redirectTo = safeRedirect(searchParams.get('redirectTo'))
      // A full navigation ensures the middleware reads the newly persisted
      // Supabase auth cookie instead of using a stale soft-navigation response.
      window.location.assign(redirectTo)
    } catch (error) {
      setError(error instanceof DOMException && error.name === 'AbortError'
        ? 'Sign in timed out. Please check your connection and try again.'
        : error instanceof Error ? error.message : 'Unable to sign in right now. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-yoru-black flex">
      {/* Left: decorative */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden">
        <img
          src="/images/remote/photo-1503899036084-c55cdd92da26.jpg"
          alt="Tokyo night"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-yoru-black/20 to-yoru-black" />
        <div className="absolute bottom-16 left-12 z-10">
          <p className="ja text-6xl text-white mb-3 opacity-80">東京</p>
          <p className="font-display text-2xl text-white">"The city that never sleeps"</p>
          <p className="text-yoru-text-secondary text-sm mt-2">Tokyo, Japan</p>
        </div>
      </div>

      {/* Right: form */}
      <div className="flex-1 lg:max-w-md flex items-center justify-center px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-sm"
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 mb-10">
            <span className="text-3xl font-display text-white">夜</span>
            <div className="flex flex-col leading-none">
              <span className="text-sm font-medium tracking-[0.3em] text-white uppercase">Yoru</span>
              <span className="text-[10px] tracking-[0.5em] text-yoru-text-secondary uppercase">Japan</span>
            </div>
          </Link>

          <h1 className="font-display text-3xl text-white mb-2">Welcome back</h1>
          <p className="text-yoru-text-secondary text-sm mb-8">Sign in to your account</p>

          <form onSubmit={handleLogin} className="space-y-4" noValidate>
            {/* Info message (email confirmed etc) */}
            {info && (
              <div role="status" className="flex items-center gap-2 p-3 rounded-lg bg-yoru-blue/10 border border-yoru-blue/20 text-yoru-blue text-sm">
                <CheckCircle size={14} />
                {info}
              </div>
            )}

            {/* Error message */}
            {error && (
              <div role="alert" className="flex items-start gap-2 p-3 rounded-lg bg-yoru-pink/10 border border-yoru-pink/20 text-yoru-pink text-sm">
                <AlertCircle size={14} className="flex-shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label className="text-xs text-yoru-text-muted uppercase tracking-wide block mb-1.5">
                Email
              </label>
              <input
                type="email"
                name="email"
                autoComplete="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-xl glass border border-yoru-border bg-transparent text-white text-sm placeholder:text-yoru-text-muted focus:outline-none focus:border-yoru-blue/60 transition-colors"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs text-yoru-text-muted uppercase tracking-wide">Password</label>
                <Link href="/auth/forgot-password" className="text-xs text-yoru-blue hover:text-yoru-cyan transition-colors">
                  Forgot?
                </Link>
              </div>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  name="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="w-full pl-4 pr-11 py-3 rounded-xl glass border border-yoru-border bg-transparent text-white text-sm placeholder:text-yoru-text-muted focus:outline-none focus:border-yoru-blue/60 transition-colors"
                />
                <button
                  type="button"
                  aria-label={showPass ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-yoru-text-muted hover:text-white transition-colors"
                >
                  {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </div>

            <Button type="submit" className="w-full mt-2" size="lg" loading={loading}>
              {loading ? 'Signing in…' : 'Sign In'}
              {!loading && <ArrowRight size={16} />}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-yoru-text-secondary">
            Don't have an account?{' '}
            <Link
              href={`/auth/register?redirectTo=${encodeURIComponent(safeRedirect(searchParams.get('redirectTo')))}`}
              className="text-yoru-blue hover:text-yoru-cyan transition-colors"
            >
              Create one
            </Link>
          </p>
        </motion.div>
      </div>
    </main>
  )
}

export default function LoginPage() {
  return <Suspense fallback={<main className="min-h-screen bg-yoru-black shimmer" />}><LoginPageContent /></Suspense>
}

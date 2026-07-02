'use client'

import { Suspense, useEffect, useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { Eye, EyeOff, ArrowRight, AlertCircle, Check } from 'lucide-react'
import { Button } from '@/components/shared'
import { createClient } from '@/lib/supabase/client'

function RegisterPageContent() {
  const searchParams = useSearchParams()
  const supabase = createClient()
  const requestedRedirect = searchParams.get('redirectTo')
  const redirectTo = requestedRedirect?.startsWith('/') && !requestedRedirect.startsWith('//')
    ? requestedRedirect
    : '/dashboard'
  const getCallbackUrl = () =>
    `${window.location.origin}/auth/callback?next=${encodeURIComponent(redirectTo)}`

  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading]   = useState(false)
  const [error, setError]       = useState('')
  const [success, setSuccess]   = useState(false)
  const [resending, setResending] = useState(false)
  const [resendMessage, setResendMessage] = useState('')
  const [resendError, setResendError] = useState('')
  const [resendCooldown, setResendCooldown] = useState(0)

  const passwordStrength = form.password.length >= 8
    ? form.password.match(/[A-Z]/) && form.password.match(/[0-9]/)
      ? 'strong'
      : 'medium'
    : form.password.length > 0
    ? 'weak'
    : 'none'

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const { error } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: { data: { full_name: form.name }, emailRedirectTo: getCallbackUrl() },
    })

    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      setSuccess(true)
    }
  }

  async function resendConfirmation() {
    if (resendCooldown > 0) return
    setResending(true)
    setResendMessage('')
    setResendError('')
    try {
      const { error } = await supabase.auth.resend({
        type: 'signup',
        email: form.email.trim().toLowerCase(),
      options: { emailRedirectTo: getCallbackUrl() },
      })
      if (error) {
        setResendError(error.message)
      } else {
        setResendMessage('Request accepted. Check your inbox, spam folder, and Resend delivery logs.')
        setResendCooldown(60)
      }
    } catch (error) {
      setResendError(error instanceof Error ? error.message : 'Could not contact the email service.')
    } finally {
      setResending(false)
    }
  }

  useEffect(() => {
    if (resendCooldown <= 0) return
    const timer = window.setInterval(() => {
      setResendCooldown(value => value <= 1 ? 0 : value - 1)
    }, 1000)
    return () => window.clearInterval(timer)
  }, [resendCooldown > 0])

  if (success) return (
    <main className="min-h-screen flex items-center justify-center bg-yoru-black px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-sm w-full text-center"
      >
        <div className="w-16 h-16 rounded-full bg-yoru-blue/20 flex items-center justify-center mx-auto mb-6">
          <Check size={28} className="text-yoru-blue" />
        </div>
        <h1 className="font-display text-3xl text-white mb-3">Check your email</h1>
        <p className="text-yoru-text-secondary text-sm mb-6">
          We've sent a confirmation link to <strong className="text-white">{form.email}</strong>
        </p>
        <button
          type="button"
          onClick={resendConfirmation}
          disabled={resending || resendCooldown > 0}
          className="w-full mb-4 px-5 py-3 rounded-full glass border border-yoru-border text-sm text-white hover:border-yoru-blue/40 disabled:opacity-50 transition-colors"
        >
          {resending
            ? 'Sending…'
            : resendCooldown > 0
              ? `Try again in ${resendCooldown}s`
              : 'Resend confirmation email'}
        </button>
        {resendMessage && <p role="status" className="text-xs text-yoru-blue mb-5">{resendMessage}</p>}
        {resendError && <p role="alert" className="text-xs text-yoru-pink mb-5">{resendError}</p>}
        <Link href={`/auth/login?redirectTo=${encodeURIComponent(redirectTo)}`} className="text-yoru-blue text-sm hover:text-yoru-cyan transition-colors">
          Back to sign in →
        </Link>
      </motion.div>
    </main>
  )

  return (
    <main className="min-h-screen bg-yoru-black flex">
      {/* Left: decorative */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden">
        <img
          src="/images/remote/photo-1528360983277-13d401cdc186.jpg"
          alt="Kyoto"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-yoru-black/20 to-yoru-black" />
        <div className="absolute bottom-16 left-12 z-10">
          <p className="ja text-6xl text-white mb-3 opacity-80">京都</p>
          <p className="font-display text-2xl text-white">"Ancient capital of Japan"</p>
          <p className="text-yoru-text-secondary text-sm mt-2">Kyoto, Japan</p>
        </div>
      </div>

      {/* Right: form */}
      <div className="flex-1 lg:max-w-md flex items-center justify-center px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-sm"
        >
          <Link href="/" className="flex items-center gap-3 mb-10">
            <span className="text-3xl font-display text-white">夜</span>
            <div className="flex flex-col leading-none">
              <span className="text-sm font-medium tracking-[0.3em] text-white uppercase">Yoru</span>
              <span className="text-[10px] tracking-[0.5em] text-yoru-text-secondary uppercase">Japan</span>
            </div>
          </Link>

          <h1 className="font-display text-3xl text-white mb-2">Create account</h1>
          <p className="text-yoru-text-secondary text-sm mb-8">Start your Japan journey today</p>

          <form onSubmit={handleRegister} className="space-y-4">
            {error && (
              <div className="flex items-center gap-2 p-3 rounded-lg bg-yoru-pink/10 border border-yoru-pink/20 text-yoru-pink text-sm">
                <AlertCircle size={14} />
                {error}
              </div>
            )}

            <div>
              <label className="text-xs text-yoru-text-muted uppercase tracking-wide block mb-1.5">Full Name</label>
              <input
                type="text"
                value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                required
                placeholder="Your full name"
                className="w-full px-4 py-3 rounded-xl glass border border-yoru-border bg-transparent text-white text-sm placeholder:text-yoru-text-muted focus:outline-none focus:border-yoru-blue/60 transition-colors"
              />
            </div>

            <div>
              <label className="text-xs text-yoru-text-muted uppercase tracking-wide block mb-1.5">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                required
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-xl glass border border-yoru-border bg-transparent text-white text-sm placeholder:text-yoru-text-muted focus:outline-none focus:border-yoru-blue/60 transition-colors"
              />
            </div>

            <div>
              <label className="text-xs text-yoru-text-muted uppercase tracking-wide block mb-1.5">Password</label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  value={form.password}
                  onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                  required
                  minLength={8}
                  placeholder="Min. 8 characters"
                  className="w-full pl-4 pr-11 py-3 rounded-xl glass border border-yoru-border bg-transparent text-white text-sm placeholder:text-yoru-text-muted focus:outline-none focus:border-yoru-blue/60 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-yoru-text-muted hover:text-white transition-colors"
                >
                  {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
              {/* Password strength */}
              {passwordStrength !== 'none' && (
                <div className="flex gap-1.5 mt-2">
                  {['weak', 'medium', 'strong'].map((level, i) => (
                    <div key={level} className={`flex-1 h-1 rounded-full transition-colors ${
                      passwordStrength === 'weak'   && i === 0 ? 'bg-yoru-pink' :
                      passwordStrength === 'medium' && i <= 1  ? 'bg-amber-400' :
                      passwordStrength === 'strong' && i <= 2  ? 'bg-green-400' :
                      'bg-yoru-border'
                    }`} />
                  ))}
                </div>
              )}
            </div>

            <Button type="submit" className="w-full mt-2" size="lg" loading={loading}>
              Create Account <ArrowRight size={16} />
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-yoru-text-secondary">
            Already have an account?{' '}
            <Link href="/auth/login" className="text-yoru-blue hover:text-yoru-cyan transition-colors">
              Sign in
            </Link>
          </p>
        </motion.div>
      </div>
    </main>
  )
}

export default function RegisterPage() {
  return <Suspense fallback={<main className="min-h-screen bg-yoru-black shimmer" />}><RegisterPageContent /></Suspense>
}

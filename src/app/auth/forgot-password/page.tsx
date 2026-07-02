'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, AlertCircle, CheckCircle, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/shared'
import { createClient } from '@/lib/supabase/client'

export default function ForgotPasswordPage() {
  const supabase = createClient()
  const [email,   setEmail]   = useState('')
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState('')
  const [sent,    setSent]    = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/reset-password`,
    })

    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      setSent(true)
    }
  }

  return (
    <main className="min-h-screen bg-yoru-black flex items-center justify-center px-6">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-yoru-purple/8 blur-[120px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-sm"
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 mb-10">
          <span className="text-3xl font-display text-white">夜</span>
          <div className="flex flex-col leading-none">
            <span className="text-sm font-medium tracking-[0.3em] text-white uppercase">Yoru</span>
            <span className="text-[10px] tracking-[0.5em] text-yoru-text-secondary uppercase">Japan</span>
          </div>
        </Link>

        {sent ? (
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-yoru-blue/20 flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={28} className="text-yoru-blue" />
            </div>
            <h1 className="font-display text-3xl text-white mb-3">Check your email</h1>
            <p className="text-yoru-text-secondary text-sm mb-6">
              We sent a password reset link to{' '}
              <span className="text-white font-medium">{email}</span>
            </p>
            <Link
              href="/auth/login"
              className="inline-flex items-center gap-2 text-sm text-yoru-blue hover:text-yoru-cyan transition-colors"
            >
              <ArrowLeft size={14} /> Back to sign in
            </Link>
          </div>
        ) : (
          <>
            <h1 className="font-display text-3xl text-white mb-2">Reset password</h1>
            <p className="text-yoru-text-secondary text-sm mb-8">
              Enter your email and we'll send you a reset link.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="flex items-center gap-2 p-3 rounded-lg bg-yoru-pink/10 border border-yoru-pink/20 text-yoru-pink text-sm">
                  <AlertCircle size={14} />
                  {error}
                </div>
              )}

              <div>
                <label className="text-xs text-yoru-text-muted uppercase tracking-wide block mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-xl glass border border-yoru-border bg-transparent text-white text-sm placeholder:text-yoru-text-muted focus:outline-none focus:border-yoru-blue/60 transition-colors"
                />
              </div>

              <Button type="submit" className="w-full mt-2" size="lg" loading={loading}>
                Send Reset Link <ArrowRight size={16} />
              </Button>
            </form>

            <div className="mt-6 text-center">
              <Link
                href="/auth/login"
                className="inline-flex items-center gap-2 text-sm text-yoru-text-secondary hover:text-white transition-colors"
              >
                <ArrowLeft size={14} /> Back to sign in
              </Link>
            </div>
          </>
        )}
      </motion.div>
    </main>
  )
}

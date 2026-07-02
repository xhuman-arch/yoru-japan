'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Eye, EyeOff, CheckCircle, AlertCircle } from 'lucide-react'
import { Button } from '@/components/shared'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'

export default function ResetPasswordPage() {
  const router   = useRouter()
  const supabase = createClient()

  const [password,  setPassword]  = useState('')
  const [confirm,   setConfirm]   = useState('')
  const [showPass,  setShowPass]  = useState(false)
  const [loading,   setLoading]   = useState(false)
  const [error,     setError]     = useState('')
  const [success,   setSuccess]   = useState(false)

  async function handleReset(e: React.FormEvent) {
    e.preventDefault()
    if (password !== confirm) {
      setError('Passwords do not match')
      return
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters')
      return
    }

    setLoading(true)
    setError('')

    const { error } = await supabase.auth.updateUser({ password })

    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      setSuccess(true)
      setTimeout(() => router.push('/dashboard'), 2000)
    }
  }

  return (
    <main className="min-h-screen bg-yoru-black flex items-center justify-center px-6">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-yoru-blue/8 blur-[120px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-sm"
      >
        <Link href="/" className="flex items-center gap-3 mb-10">
          <span className="text-3xl font-display text-white">夜</span>
          <div className="flex flex-col leading-none">
            <span className="text-sm font-medium tracking-[0.3em] text-white uppercase">Yoru</span>
            <span className="text-[10px] tracking-[0.5em] text-yoru-text-secondary uppercase">Japan</span>
          </div>
        </Link>

        {success ? (
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-yoru-blue/20 flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={28} className="text-yoru-blue" />
            </div>
            <h1 className="font-display text-3xl text-white mb-3">Password updated!</h1>
            <p className="text-yoru-text-secondary text-sm">Redirecting to your dashboard…</p>
          </div>
        ) : (
          <>
            <h1 className="font-display text-3xl text-white mb-2">New password</h1>
            <p className="text-yoru-text-secondary text-sm mb-8">Enter your new password below.</p>

            <form onSubmit={handleReset} className="space-y-4">
              {error && (
                <div className="flex items-center gap-2 p-3 rounded-lg bg-yoru-pink/10 border border-yoru-pink/20 text-yoru-pink text-sm">
                  <AlertCircle size={14} />
                  {error}
                </div>
              )}

              <div>
                <label className="text-xs text-yoru-text-muted uppercase tracking-wide block mb-1.5">
                  New Password
                </label>
                <div className="relative">
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                    minLength={8}
                    placeholder="Min. 8 characters"
                    className="w-full pl-4 pr-11 py-3 rounded-xl glass border border-yoru-border bg-transparent text-white text-sm placeholder:text-yoru-text-muted focus:outline-none focus:border-yoru-blue/60 transition-colors"
                  />
                  <button type="button" onClick={() => setShowPass(!showPass)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-yoru-text-muted hover:text-white transition-colors">
                    {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              </div>

              <div>
                <label className="text-xs text-yoru-text-muted uppercase tracking-wide block mb-1.5">
                  Confirm Password
                </label>
                <input
                  type="password"
                  value={confirm}
                  onChange={e => setConfirm(e.target.value)}
                  required
                  placeholder="Repeat password"
                  className="w-full px-4 py-3 rounded-xl glass border border-yoru-border bg-transparent text-white text-sm placeholder:text-yoru-text-muted focus:outline-none focus:border-yoru-blue/60 transition-colors"
                />
              </div>

              <Button type="submit" className="w-full mt-2" size="lg" loading={loading}>
                Update Password
              </Button>
            </form>
          </>
        )}
      </motion.div>
    </main>
  )
}

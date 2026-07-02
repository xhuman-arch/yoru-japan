'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, AlertCircle, MapPin, Mail, Clock } from 'lucide-react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Button } from '@/components/shared'

const TOPICS = [
  'Booking enquiry',
  'Private / custom tour',
  'Change or cancellation',
  'Press & media',
  'Partnership',
  'Other',
]

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '', email: '', topic: '', message: '',
  })
  const [loading,  setLoading]  = useState(false)
  const [success,  setSuccess]  = useState(false)
  const [error,    setError]    = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) {
      setError('Please fill in all required fields.'); return
    }
    setError('')
    const subject = encodeURIComponent(`[${form.topic || 'General enquiry'}] Yoru Japan enquiry`)
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)
    window.location.href = `mailto:hello@yorujapan.com?subject=${subject}&body=${body}`
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-24">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">

          {/* Header */}
          <div className="mb-14">
            <p className="text-xs tracking-[0.4em] uppercase text-yoru-blue mb-4">Get in touch</p>
            <h1 className="font-display text-5xl lg:text-6xl text-white mb-4">Contact Us</h1>
            <p className="text-yoru-text-secondary max-w-lg">
              We respond to every message within 2 hours during business hours. No bots, no templates — a real person from our team.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-12">

            {/* Left: Info */}
            <div className="space-y-6">
              <div className="glass border border-yoru-border rounded-2xl p-6 space-y-5">
                <h2 className="font-display text-xl text-white">Reach us directly</h2>
                {[
                  { icon: Mail,   label: 'Email', value: 'hello@yorujapan.com' },
                  { icon: Clock,  label: 'Response time', value: 'Within 2 hours (JST 9am–8pm)' },
                  { icon: MapPin, label: 'Base office', value: 'Shinjuku, Tokyo, Japan' },
                ].map(item => (
                  <div key={item.label} className="flex items-start gap-3">
                    <item.icon size={14} className="text-yoru-blue mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-[10px] text-yoru-text-muted uppercase tracking-wide">{item.label}</p>
                      <p className="text-sm text-white mt-0.5">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="glass border border-yoru-border rounded-2xl p-6">
                <h3 className="font-medium text-white mb-4 text-sm">Prefer self-service?</h3>
                <div className="space-y-3">
                  {[
                    { label: 'Help Center',          href: '/help' },
                    { label: 'Cancellation Policy',  href: '/cancellation-policy' },
                    { label: 'How It Works',         href: '/how-it-works' },
                  ].map(link => (
                    <a key={link.href} href={link.href}
                      className="flex items-center justify-between text-sm text-yoru-text-secondary hover:text-white transition-colors group">
                      {link.label}
                      <span className="text-yoru-text-muted group-hover:text-yoru-blue transition-colors">→</span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Office hours */}
              <div className="glass border border-yoru-border rounded-2xl p-6">
                <h3 className="font-medium text-white mb-4 text-sm">Office hours (JST)</h3>
                <div className="space-y-2 text-sm">
                  {[
                    { day: 'Monday – Friday', hours: '9:00am – 8:00pm' },
                    { day: 'Saturday',        hours: '10:00am – 6:00pm' },
                    { day: 'Sunday',          hours: '12:00pm – 5:00pm' },
                  ].map(row => (
                    <div key={row.day} className="flex justify-between">
                      <span className="text-yoru-text-secondary">{row.day}</span>
                      <span className="text-white">{row.hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Form */}
            <div className="lg:col-span-2">
              <AnimatePresence mode="wait">
                {success ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="glass border border-yoru-border rounded-2xl p-12 text-center h-full flex flex-col items-center justify-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-yoru-blue/20 flex items-center justify-center mx-auto mb-6">
                      <Check size={28} className="text-yoru-blue" />
                    </div>
                    <h2 className="font-display text-3xl text-white mb-3">Message sent!</h2>
                    <p className="text-yoru-text-secondary max-w-sm">
                      Thanks for reaching out, {form.name.split(' ')[0]}. We'll reply to <span className="text-white">{form.email}</span> within 2 hours.
                    </p>
                    <button
                      onClick={() => { setSuccess(false); setForm({ name: '', email: '', topic: '', message: '' }) }}
                      className="mt-8 text-sm text-yoru-blue hover:text-yoru-cyan transition-colors"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="glass border border-yoru-border rounded-2xl p-8 space-y-5"
                  >
                    <h2 className="font-display text-2xl text-white mb-2">Send us a message</h2>

                    {error && (
                      <div className="flex items-center gap-2 p-3 rounded-lg bg-yoru-pink/10 border border-yoru-pink/20 text-yoru-pink text-sm">
                        <AlertCircle size={14} />{error}
                      </div>
                    )}

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs text-yoru-text-muted uppercase tracking-wide block mb-1.5">
                          Full Name <span className="text-yoru-pink">*</span>
                        </label>
                        <input
                          value={form.name}
                          onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                          placeholder="Your name"
                          className="w-full px-4 py-3 rounded-xl glass border border-yoru-border bg-transparent text-white text-sm placeholder:text-yoru-text-muted focus:outline-none focus:border-yoru-blue/60 transition-colors"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-yoru-text-muted uppercase tracking-wide block mb-1.5">
                          Email <span className="text-yoru-pink">*</span>
                        </label>
                        <input
                          type="email"
                          value={form.email}
                          onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                          placeholder="you@email.com"
                          className="w-full px-4 py-3 rounded-xl glass border border-yoru-border bg-transparent text-white text-sm placeholder:text-yoru-text-muted focus:outline-none focus:border-yoru-blue/60 transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs text-yoru-text-muted uppercase tracking-wide block mb-1.5">Topic</label>
                      <select
                        value={form.topic}
                        onChange={e => setForm(f => ({ ...f, topic: e.target.value }))}
                        className="w-full px-4 py-3 rounded-xl glass border border-yoru-border bg-yoru-card text-white text-sm focus:outline-none focus:border-yoru-blue/60 [color-scheme:dark]"
                      >
                        <option value="">Select a topic…</option>
                        {TOPICS.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>

                    <div>
                      <label className="text-xs text-yoru-text-muted uppercase tracking-wide block mb-1.5">
                        Message <span className="text-yoru-pink">*</span>
                      </label>
                      <textarea
                        value={form.message}
                        onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                        rows={6}
                        placeholder="Tell us about your enquiry, travel dates, group size, or anything else we should know…"
                        className="w-full px-4 py-3 rounded-xl glass border border-yoru-border bg-transparent text-white text-sm placeholder:text-yoru-text-muted focus:outline-none focus:border-yoru-blue/60 transition-colors resize-none"
                      />
                    </div>

                    <Button type="submit" size="lg" loading={loading} className="w-full">
                      Send Message
                    </Button>

                    <p className="text-xs text-yoru-text-muted text-center">
                      We respond within 2 hours · hello@yorujapan.com
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

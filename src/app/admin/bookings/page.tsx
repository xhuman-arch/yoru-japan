'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, X, Eye, Check, AlertCircle, Download, Mail, RotateCcw } from 'lucide-react'
import { formatPrice, formatDate } from '@/lib/utils'
import { cn } from '@/lib/utils'
import { useAdminAccess } from '@/hooks/useAdminAccess'

const STATUS_OPTIONS = ['pending', 'confirmed', 'cancelled', 'completed', 'refunded']

const STATUS_STYLES: Record<string, string> = {
  confirmed: 'text-green-400 bg-green-400/10 border-green-400/20',
  pending:   'text-amber-400 bg-amber-400/10 border-amber-400/20',
  cancelled: 'text-red-400 bg-red-400/10 border-red-400/20',
  completed: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
  refunded:  'text-purple-400 bg-purple-400/10 border-purple-400/20',
}

export default function AdminBookingsPage() {
  const { readOnly } = useAdminAccess()
  const [bookings,    setBookings]    = useState<any[]>([])
  const [loading,     setLoading]     = useState(true)
  const [search,      setSearch]      = useState('')
  const [statusFilter,setStatusFilter]= useState<string>('all')
  const [selected,    setSelected]    = useState<any | null>(null)
  const [updating,    setUpdating]    = useState(false)
  const [emailSubject,setEmailSubject]= useState('')
  const [emailMessage,setEmailMessage]= useState('')
  const [emailing,    setEmailing]    = useState(false)
  const [refunding,   setRefunding]   = useState(false)
  const [toast,       setToast]       = useState<{ msg: string; type: 'success' | 'error' } | null>(null)

  const showToast = (msg: string, type: 'success' | 'error' = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3000)
  }

  useEffect(() => {
    async function load() {
      try {
        const response = await fetch('/api/admin/bookings')
        const result = await response.json()
        if (!response.ok) throw new Error(result.error ?? 'Could not load bookings')
        setBookings(result.bookings ?? [])
      } catch (error) {
        showToast(error instanceof Error ? error.message : 'Could not load bookings', 'error')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  async function updateStatus(id: string, status: string) {
    if (readOnly) { showToast('Demo admin is read-only', 'error'); return }
    setUpdating(true)
    const response = await fetch('/api/admin/bookings', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    })
    const result = await response.json()
    if (!response.ok) {
      showToast(result.error ?? 'Could not update booking', 'error')
    } else {
      setBookings(prev => prev.map(b => b.id === id ? { ...b, status } : b))
      if (selected?.id === id) setSelected((prev: any) => ({ ...prev, status }))
      showToast('Status updated!')
    }
    setUpdating(false)
  }

  async function sendCustomerEmail() {
    if (readOnly) { showToast('Demo admin is read-only', 'error'); return }
    if (!selected || !emailSubject.trim() || !emailMessage.trim()) {
      showToast('Add an email subject and message first', 'error')
      return
    }
    setEmailing(true)
    const response = await fetch('/api/admin/bookings/email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ bookingId: selected.id, subject: emailSubject, message: emailMessage }),
    })
    const result = await response.json()
    setEmailing(false)
    if (!response.ok) { showToast(result.error ?? 'Could not send email', 'error'); return }
    setEmailSubject('')
    setEmailMessage('')
    showToast('Email sent to customer')
  }

  async function refundBooking() {
    if (readOnly) { showToast('Demo admin is read-only', 'error'); return }
    if (!selected) return
    if (!window.confirm(`Refund booking ${selected.booking_reference}? This will create a Stripe refund.`)) return
    setRefunding(true)
    const response = await fetch('/api/admin/bookings/refund', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ bookingId: selected.id, reason: 'requested_by_customer' }),
    })
    const result = await response.json()
    setRefunding(false)
    if (!response.ok) { showToast(result.error ?? 'Could not refund booking', 'error'); return }
    setBookings(prev => prev.map(b => b.id === selected.id ? { ...b, status: 'refunded', payment_status: 'refunded' } : b))
    setSelected((prev: any) => prev ? { ...prev, status: 'refunded', payment_status: 'refunded' } : prev)
    showToast('Stripe refund created')
  }

  const filtered = bookings.filter(b => {
    const matchSearch =
      b.booking_reference?.toLowerCase().includes(search.toLowerCase()) ||
      b.user?.full_name?.toLowerCase().includes(search.toLowerCase()) ||
      b.tour?.title?.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === 'all' || b.status === statusFilter
    return matchSearch && matchStatus
  })

  const totalRevenue = filtered
    .filter(b => b.status !== 'cancelled' && b.status !== 'refunded')
    .reduce((s, b) => s + (b.total_price ?? 0), 0)

  return (
    <div className="p-6 lg:p-8 max-w-7xl">
      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            className={cn('fixed top-6 right-6 z-[100] flex items-center gap-2 px-4 py-3 rounded-xl text-sm shadow-lg',
              toast.type === 'success' ? 'bg-green-500/20 border border-green-500/30 text-green-400' : 'bg-yoru-pink/20 border border-yoru-pink/30 text-yoru-pink'
            )}>
            {toast.type === 'success' ? <Check size={14} /> : <AlertCircle size={14} />}
            {toast.msg}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-2xl text-white">Bookings</h1>
          <p className="text-xs text-yoru-text-muted mt-0.5">
            {filtered.length} bookings · {formatPrice(totalRevenue)} revenue
          </p>
        </div>
        <a
          href="/api/admin/bookings/export"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl glass border border-yoru-border text-sm text-white hover:border-yoru-blue/40 transition-all"
        >
          <Download size={14} /> Export CSV
        </a>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-yoru-text-muted" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by ref, customer, tour…"
            className="w-full pl-9 pr-4 py-2.5 rounded-xl glass border border-yoru-border bg-transparent text-white text-sm placeholder:text-yoru-text-muted focus:outline-none focus:border-yoru-blue/50"
          />
        </div>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
          className="px-4 py-2.5 rounded-xl glass border border-yoru-border bg-yoru-card text-white text-sm focus:outline-none focus:border-yoru-blue/50 [color-scheme:dark] capitalize">
          <option value="all">All statuses</option>
          {STATUS_OPTIONS.map(s => <option key={s} value={s} className="capitalize">{s}</option>)}
        </select>
      </div>

      {/* Table */}
      <div className="glass border border-yoru-border rounded-xl overflow-hidden">
        {loading ? (
          <div className="p-6 space-y-3">{Array.from({ length: 6 }).map((_, i) => <div key={i} className="h-12 shimmer rounded" />)}</div>
        ) : filtered.length === 0 ? (
          <div className="p-16 text-center"><p className="text-yoru-text-muted text-sm">No bookings found</p></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-yoru-border text-[10px] text-yoru-text-muted uppercase tracking-widest">
                  <th className="text-left p-4">Reference</th>
                  <th className="text-left p-4">Customer</th>
                  <th className="text-left p-4 hidden md:table-cell">Tour</th>
                  <th className="text-left p-4 hidden lg:table-cell">Date</th>
                  <th className="text-right p-4">Amount</th>
                  <th className="text-left p-4">Status</th>
                  <th className="text-right p-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(b => (
                  <tr key={b.id} className="border-b border-yoru-border last:border-none hover:bg-yoru-muted/20 transition-colors">
                    <td className="p-4 font-mono text-xs text-yoru-blue">{b.booking_reference}</td>
                    <td className="p-4">
                      <p className="text-white text-xs">{b.user?.full_name ?? '—'}</p>
                      <p className="text-yoru-text-muted text-[10px]">{b.user?.email ?? ''}</p>
                    </td>
                    <td className="p-4 text-yoru-text-secondary text-xs hidden md:table-cell">{b.tour?.title ?? '—'}</td>
                    <td className="p-4 text-yoru-text-secondary text-xs hidden lg:table-cell">
                      {b.travel_date ? formatDate(b.travel_date) : '—'}
                    </td>
                    <td className="p-4 text-right text-white text-xs font-medium">{formatPrice(b.total_price)}</td>
                    <td className="p-4">
                      <span className={cn('px-2.5 py-1 rounded-full text-[10px] border capitalize', STATUS_STYLES[b.status] ?? 'text-white')}>
                        {b.status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <button onClick={() => setSelected(b)}
                        className="p-1.5 rounded hover:bg-yoru-muted/40 text-yoru-text-muted hover:text-yoru-blue transition-all">
                        <Eye size={13} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Booking detail drawer */}
      <AnimatePresence>
        {selected && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-start justify-end bg-black/60"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="relative h-full w-full max-w-md bg-yoru-charcoal border-l border-yoru-border overflow-y-auto"
              onClick={e => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-display text-xl text-white">Booking Detail</h2>
                  <button onClick={() => setSelected(null)} className="text-yoru-text-muted hover:text-white transition-colors">
                    <X size={18} />
                  </button>
                </div>

                {/* Tour info */}
                {selected.tour?.cover_image && (
                  <div className="relative h-40 rounded-xl overflow-hidden mb-5">
                    <img src={selected.tour.cover_image} alt="" className="object-cover w-full h-full" />
                    <div className="absolute inset-0 bg-gradient-to-t from-yoru-black/80 to-transparent" />
                    <div className="absolute bottom-3 left-4">
                      <p className="text-white font-medium">{selected.tour?.title}</p>
                      <p className="text-xs text-yoru-text-secondary">{selected.tour?.destination?.name}</p>
                    </div>
                  </div>
                )}

                {/* Reference + status */}
                <div className="glass border border-yoru-border rounded-xl p-4 mb-4 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-yoru-text-muted">Reference</span>
                    <span className="font-mono text-xs text-yoru-blue">{selected.booking_reference}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-yoru-text-muted">Total</span>
                    <span className="text-white font-medium">{formatPrice(selected.total_price)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-yoru-text-muted">Travelers</span>
                    <span className="text-white">{selected.traveler_count}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-yoru-text-muted">Travel date</span>
                    <span className="text-white">{selected.travel_date ? formatDate(selected.travel_date) : '—'}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-yoru-text-muted">Payment</span>
                    <span className={cn('text-xs capitalize', selected.payment_status === 'paid' ? 'text-green-400' : 'text-amber-400')}>
                      {selected.payment_status}
                    </span>
                  </div>
                </div>

                {/* Customer */}
                <div className="glass border border-yoru-border rounded-xl p-4 mb-4">
                  <p className="text-xs text-yoru-text-muted uppercase tracking-wide mb-3">Customer</p>
                  <p className="text-white text-sm font-medium">{selected.user?.full_name ?? '—'}</p>
                  <p className="text-xs text-yoru-text-secondary mt-1">{selected.user?.email ?? '—'}</p>
                </div>

                {/* Special requests */}
                {selected.special_requests && (
                  <div className="glass border border-yoru-border rounded-xl p-4 mb-4">
                    <p className="text-xs text-yoru-text-muted uppercase tracking-wide mb-2">Special Requests</p>
                    <p className="text-sm text-yoru-text-secondary">{selected.special_requests}</p>
                  </div>
                )}

                {/* Status update */}
                <div className="mb-5">
                  <p className="text-xs text-yoru-text-muted uppercase tracking-wide mb-3">Update Status</p>
                  <div className="grid grid-cols-2 gap-2">
                    {STATUS_OPTIONS.map(s => (
                      <button key={s}
                        onClick={() => updateStatus(selected.id, s)}
                        disabled={updating || selected.status === s || readOnly}
                        className={cn(
                          'py-2.5 px-3 rounded-xl text-xs capitalize transition-all border',
                          selected.status === s
                            ? cn('border', STATUS_STYLES[s])
                            : 'glass border-yoru-border text-yoru-text-secondary hover:text-white hover:border-yoru-blue/40 disabled:opacity-50'
                        )}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="glass border border-yoru-border rounded-xl p-4 mb-5">
                  <p className="text-xs text-yoru-text-muted uppercase tracking-wide mb-3">Manual email</p>
                  <input
                    value={emailSubject}
                    onChange={event => setEmailSubject(event.target.value)}
                    placeholder="Subject"
                    className="w-full px-3 py-2 rounded-lg glass border border-yoru-border bg-transparent text-white text-xs placeholder:text-yoru-text-muted focus:outline-none focus:border-yoru-blue/50 mb-2"
                  />
                  <textarea
                    value={emailMessage}
                    onChange={event => setEmailMessage(event.target.value)}
                    placeholder="Message to customer"
                    rows={4}
                    className="w-full px-3 py-2 rounded-lg glass border border-yoru-border bg-transparent text-white text-xs placeholder:text-yoru-text-muted focus:outline-none focus:border-yoru-blue/50 resize-none mb-3"
                  />
                  <button
                    onClick={sendCustomerEmail}
                    disabled={emailing || readOnly}
                    className="w-full inline-flex justify-center items-center gap-2 py-2.5 rounded-xl bg-yoru-blue text-yoru-black text-sm font-medium disabled:opacity-50"
                  >
                    <Mail size={14} /> {emailing ? 'Sending...' : 'Send Email'}
                  </button>
                </div>

                <button
                  onClick={refundBooking}
                  disabled={refunding || selected.payment_status !== 'paid' || readOnly}
                  className="w-full inline-flex justify-center items-center gap-2 py-3 rounded-xl bg-yoru-pink/10 border border-yoru-pink/30 text-yoru-pink text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <RotateCcw size={14} /> {refunding ? 'Refunding...' : 'Refund via Stripe'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

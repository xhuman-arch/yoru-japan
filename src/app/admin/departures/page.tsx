'use client'

import { useEffect, useMemo, useState } from 'react'
import { CalendarDays, Plus, Search, Trash2, Check, AlertCircle } from 'lucide-react'
import { cn, formatPrice } from '@/lib/utils'
import { useAdminAccess } from '@/hooks/useAdminAccess'

const STATUSES = ['available', 'sold_out', 'closed', 'cancelled']

const EMPTY_FORM = {
  tour_slug: '',
  starts_at: '',
  timezone: 'Asia/Tokyo',
  capacity: 8,
  reserved_count: 0,
  price_per_person_cents: 10000,
  currency: 'USD',
  status: 'available',
  sales_close_at: '',
}

export default function AdminDeparturesPage() {
  const { readOnly } = useAdminAccess()
  const [departures, setDepartures] = useState<any[]>([])
  const [tours, setTours] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [form, setForm] = useState({ ...EMPTY_FORM })
  const [editingId, setEditingId] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null)

  const showToast = (msg: string, type: 'success' | 'error' = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3000)
  }

  useEffect(() => {
    async function load() {
      try {
        const [departuresResponse, toursResponse] = await Promise.all([
          fetch('/api/admin/departures'),
          fetch('/api/admin/tours'),
        ])
        const departuresResult = await departuresResponse.json()
        const toursResult = await toursResponse.json()
        if (!departuresResponse.ok) throw new Error(departuresResult.error ?? 'Could not load departures')
        if (!toursResponse.ok) throw new Error(toursResult.error ?? 'Could not load tours')
        setDepartures(departuresResult.departures ?? [])
        setTours(toursResult.tours ?? [])
      } catch (error) {
        showToast(error instanceof Error ? error.message : 'Could not load departures', 'error')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const filtered = useMemo(() => {
    return departures.filter(departure =>
      departure.tour_slug.toLowerCase().includes(search.toLowerCase()) ||
      departure.status.toLowerCase().includes(search.toLowerCase())
    )
  }, [departures, search])

  function editDeparture(departure: any) {
    if (readOnly) { showToast('Demo admin is read-only', 'error'); return }
    setEditingId(departure.id)
    setForm({
      tour_slug: departure.tour_slug,
      starts_at: departure.starts_at?.slice(0, 16) ?? '',
      timezone: departure.timezone ?? 'Asia/Tokyo',
      capacity: departure.capacity,
      reserved_count: departure.reserved_count,
      price_per_person_cents: departure.price_per_person_cents,
      currency: departure.currency ?? 'USD',
      status: departure.status,
      sales_close_at: departure.sales_close_at?.slice(0, 16) ?? '',
    })
  }

  function resetForm() {
    setEditingId(null)
    setForm({ ...EMPTY_FORM })
  }

  async function saveDeparture() {
    if (readOnly) { showToast('Demo admin is read-only', 'error'); return }
    if (!form.tour_slug || !form.starts_at) {
      showToast('Choose tour and start time first', 'error')
      return
    }
    setSaving(true)
    const payload = {
      ...form,
      starts_at: new Date(form.starts_at).toISOString(),
      sales_close_at: form.sales_close_at ? new Date(form.sales_close_at).toISOString() : null,
    }
    const response = await fetch('/api/admin/departures', {
      method: editingId ? 'PATCH' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(editingId ? { id: editingId, ...payload } : payload),
    })
    const result = await response.json()
    setSaving(false)
    if (!response.ok) { showToast(result.error ?? 'Could not save departure', 'error'); return }
    if (editingId) setDepartures(prev => prev.map(item => item.id === editingId ? result.departure : item))
    else setDepartures(prev => [...prev, result.departure].sort((a, b) => a.starts_at.localeCompare(b.starts_at)))
    resetForm()
    showToast(editingId ? 'Departure updated' : 'Departure created')
  }

  async function deleteDeparture(id: string) {
    if (readOnly) { showToast('Demo admin is read-only', 'error'); return }
    if (!window.confirm('Delete this departure?')) return
    const response = await fetch('/api/admin/departures', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    })
    const result = await response.json()
    if (!response.ok) { showToast(result.error ?? 'Could not delete departure', 'error'); return }
    setDepartures(prev => prev.filter(item => item.id !== id))
    showToast('Departure deleted')
  }

  return (
    <div className="p-6 lg:p-8 max-w-7xl">
      {toast && (
        <div className={cn('fixed top-6 right-6 z-[100] flex items-center gap-2 px-4 py-3 rounded-xl text-sm shadow-lg',
          toast.type === 'success' ? 'bg-green-500/20 border border-green-500/30 text-green-400' : 'bg-yoru-pink/20 border border-yoru-pink/30 text-yoru-pink'
        )}>
          {toast.type === 'success' ? <Check size={14} /> : <AlertCircle size={14} />}
          {toast.msg}
        </div>
      )}

      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-2xl text-white">Departures</h1>
          <p className="text-xs text-yoru-text-muted mt-0.5">Manage tour dates, inventory, and prices</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-[360px_1fr] gap-6">
        <div className="glass border border-yoru-border rounded-xl p-5 h-fit">
          <h2 className="text-white font-medium mb-4 flex items-center gap-2">
            <Plus size={15} /> {editingId ? 'Edit departure' : 'New departure'}
          </h2>
          <div className="space-y-3">
            <select value={form.tour_slug} onChange={event => setForm(f => ({ ...f, tour_slug: event.target.value }))}
              className="w-full px-3 py-2.5 rounded-lg glass border border-yoru-border bg-yoru-card text-white text-sm [color-scheme:dark]">
              <option value="">Select tour</option>
              {tours.map(tour => <option key={tour.id} value={tour.slug}>{tour.title}</option>)}
            </select>
            <input type="datetime-local" value={form.starts_at} onChange={event => setForm(f => ({ ...f, starts_at: event.target.value }))}
              className="w-full px-3 py-2.5 rounded-lg glass border border-yoru-border bg-transparent text-white text-sm [color-scheme:dark]" />
            <input value={form.timezone} onChange={event => setForm(f => ({ ...f, timezone: event.target.value }))}
              className="w-full px-3 py-2.5 rounded-lg glass border border-yoru-border bg-transparent text-white text-sm" />
            <div className="grid grid-cols-2 gap-3">
              <input type="number" min={1} value={form.capacity} onChange={event => setForm(f => ({ ...f, capacity: Number(event.target.value) }))}
                className="w-full px-3 py-2.5 rounded-lg glass border border-yoru-border bg-transparent text-white text-sm" placeholder="Capacity" />
              <input type="number" min={0} value={form.reserved_count} onChange={event => setForm(f => ({ ...f, reserved_count: Number(event.target.value) }))}
                className="w-full px-3 py-2.5 rounded-lg glass border border-yoru-border bg-transparent text-white text-sm" placeholder="Reserved" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input type="number" min={0} value={form.price_per_person_cents} onChange={event => setForm(f => ({ ...f, price_per_person_cents: Number(event.target.value) }))}
                className="w-full px-3 py-2.5 rounded-lg glass border border-yoru-border bg-transparent text-white text-sm" placeholder="Price cents" />
              <input value={form.currency} onChange={event => setForm(f => ({ ...f, currency: event.target.value.toUpperCase().slice(0, 3) }))}
                className="w-full px-3 py-2.5 rounded-lg glass border border-yoru-border bg-transparent text-white text-sm" />
            </div>
            <select value={form.status} onChange={event => setForm(f => ({ ...f, status: event.target.value }))}
              className="w-full px-3 py-2.5 rounded-lg glass border border-yoru-border bg-yoru-card text-white text-sm [color-scheme:dark]">
              {STATUSES.map(status => <option key={status} value={status}>{status}</option>)}
            </select>
            <label className="block">
              <span className="text-[10px] uppercase tracking-widest text-yoru-text-muted">Sales close at</span>
              <input type="datetime-local" value={form.sales_close_at} onChange={event => setForm(f => ({ ...f, sales_close_at: event.target.value }))}
                className="mt-1 w-full px-3 py-2.5 rounded-lg glass border border-yoru-border bg-transparent text-white text-sm [color-scheme:dark]" />
            </label>
            <div className="flex gap-2">
              <button onClick={resetForm} className="flex-1 py-2.5 rounded-xl glass border border-yoru-border text-sm text-white">Reset</button>
              <button onClick={saveDeparture} disabled={saving || readOnly} className="flex-1 py-2.5 rounded-xl bg-yoru-blue text-yoru-black text-sm font-medium disabled:opacity-50">
                {saving ? 'Saving...' : 'Save'}
              </button>
            </div>
          </div>
        </div>

        <div>
          <div className="relative mb-4 max-w-sm">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-yoru-text-muted" />
            <input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search departures..."
              className="w-full pl-9 pr-4 py-2.5 rounded-xl glass border border-yoru-border bg-transparent text-white text-sm placeholder:text-yoru-text-muted focus:outline-none focus:border-yoru-blue/50" />
          </div>

          <div className="glass border border-yoru-border rounded-xl overflow-hidden">
            {loading ? (
              <div className="p-6 space-y-3">{Array.from({ length: 6 }).map((_, i) => <div key={i} className="h-12 shimmer rounded" />)}</div>
            ) : filtered.length === 0 ? (
              <div className="p-16 text-center text-yoru-text-muted text-sm">No departures found</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-yoru-border text-[10px] text-yoru-text-muted uppercase tracking-widest">
                      <th className="text-left p-4">Tour</th><th className="text-left p-4">Start</th><th className="text-center p-4">Seats</th><th className="text-right p-4">Price</th><th className="text-left p-4">Status</th><th className="text-right p-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map(departure => (
                      <tr key={departure.id} className="border-b border-yoru-border last:border-none hover:bg-yoru-muted/20">
                        <td className="p-4 text-white text-xs">{departure.tour_slug}</td>
                        <td className="p-4 text-yoru-text-secondary text-xs">{new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: departure.timezone }).format(new Date(departure.starts_at))}</td>
                        <td className="p-4 text-center text-xs text-white">{departure.reserved_count}/{departure.capacity}</td>
                        <td className="p-4 text-right text-xs text-white">{formatPrice(departure.price_per_person_cents / 100, departure.currency)}</td>
                        <td className="p-4"><span className="px-2 py-1 rounded-full text-[10px] bg-yoru-blue/10 text-yoru-blue">{departure.status}</span></td>
                        <td className="p-4 text-right">
                          <button onClick={() => editDeparture(departure)} disabled={readOnly} className="px-2 py-1 text-xs text-yoru-blue disabled:opacity-40">Edit</button>
                          <button onClick={() => deleteDeparture(departure.id)} disabled={readOnly} className="p-1.5 text-yoru-pink disabled:opacity-40"><Trash2 size={13} /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Edit, Trash2, Eye, Search, X, Check, AlertCircle } from 'lucide-react'
import { Button } from '@/components/shared'
import { formatPrice } from '@/lib/utils'
import { cn } from '@/lib/utils'
import type { Tour, Destination } from '@/types'
import { useAdminAccess } from '@/hooks/useAdminAccess'

const CATEGORIES = ['cultural','adventure','culinary','nature','city','seasonal','luxury','photography']
const DIFFICULTIES = ['easy','moderate','challenging']

const EMPTY_TOUR = {
  title: '', slug: '', short_description: '', description: '',
  cover_image: '', duration_days: 1, max_group_size: 12,
  difficulty: 'easy', category: 'cultural', price_per_person: 0,
  original_price: null as number | null,
  included: [] as string[], excluded: [] as string[],
  highlights: [] as string[], meeting_point: '',
  is_featured: false, is_active: true,
  destination_id: '',
}

export default function AdminToursPage() {
  const { readOnly } = useAdminAccess()
  const [tours,        setTours]        = useState<Tour[]>([])
  const [destinations, setDestinations] = useState<Destination[]>([])
  const [loading,      setLoading]      = useState(true)
  const [search,       setSearch]       = useState('')
  const [modalOpen,    setModalOpen]    = useState(false)
  const [editTour,     setEditTour]     = useState<Tour | null>(null)
  const [form,         setForm]         = useState({ ...EMPTY_TOUR })
  const [saving,       setSaving]       = useState(false)
  const [deleteId,     setDeleteId]     = useState<string | null>(null)
  const [toast,        setToast]        = useState<{ msg: string; type: 'success' | 'error' } | null>(null)

  // helpers
  const showToast = (msg: string, type: 'success' | 'error' = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3000)
  }

  const slugify = (str: string) =>
    str.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '').replace(/--+/g, '-').trim()

  // fetch
  useEffect(() => {
    async function load() {
      try {
        const response = await fetch('/api/admin/tours')
        const result = await response.json()
        if (!response.ok) throw new Error(result.error ?? 'Could not load tours')
        setTours((result.tours as Tour[]) ?? [])
        setDestinations((result.destinations as Destination[]) ?? [])
      } catch (error) {
        showToast(error instanceof Error ? error.message : 'Could not load tours', 'error')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  function openCreate() {
    if (readOnly) { showToast('Demo admin is read-only', 'error'); return }
    setEditTour(null)
    setForm({ ...EMPTY_TOUR })
    setModalOpen(true)
  }

  function openEdit(tour: Tour) {
    if (readOnly) { showToast('Demo admin is read-only', 'error'); return }
    setEditTour(tour)
    setForm({
      title:             tour.title,
      slug:              tour.slug,
      short_description: tour.short_description,
      description:       tour.description,
      cover_image:       tour.cover_image,
      duration_days:     tour.duration_days,
      max_group_size:    tour.max_group_size,
      difficulty:        tour.difficulty,
      category:          tour.category,
      price_per_person:  tour.price_per_person,
      original_price:    tour.original_price ?? null,
      included:          tour.included ?? [],
      excluded:          tour.excluded ?? [],
      highlights:        tour.highlights ?? [],
      meeting_point:     tour.meeting_point ?? '',
      is_featured:       tour.is_featured,
      is_active:         tour.is_active,
      destination_id:    tour.destination_id,
    })
    setModalOpen(true)
  }

  async function handleSave() {
    if (readOnly) { showToast('Demo admin is read-only', 'error'); return }
    if (!form.title || !form.destination_id || !form.price_per_person) {
      showToast('Fill in all required fields', 'error'); return
    }
    setSaving(true)
    const payload = {
      ...form,
      slug: form.slug || slugify(form.title),
      original_price: form.original_price || null,
    }

    if (editTour) {
      const response = await fetch('/api/admin/tours', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: editTour.id, ...payload }),
      })
      const result = await response.json()
      if (!response.ok) { showToast(result.error ?? 'Could not update tour', 'error'); setSaving(false); return }
      setTours(prev => prev.map(t => t.id === editTour.id ? result.tour as Tour : t))
      showToast('Tour updated!')
    } else {
      const response = await fetch('/api/admin/tours', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const result = await response.json()
      if (!response.ok) { showToast(result.error ?? 'Could not create tour', 'error'); setSaving(false); return }
      setTours(prev => [result.tour as Tour, ...prev])
      showToast('Tour created!')
    }
    setSaving(false)
    setModalOpen(false)
  }

  async function handleDelete(id: string) {
    if (readOnly) { showToast('Demo admin is read-only', 'error'); return }
    const response = await fetch('/api/admin/tours', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    })
    const result = await response.json()
    if (!response.ok) { showToast(result.error ?? 'Could not delete tour', 'error'); return }
    setTours(prev => prev.filter(t => t.id !== id))
    setDeleteId(null)
    showToast('Tour deleted')
  }

  async function uploadCoverImage(file: File) {
    if (readOnly) { showToast('Demo admin is read-only', 'error'); return }
    const body = new FormData()
    body.append('file', file)
    body.append('folder', 'tours')
    const response = await fetch('/api/admin/uploads', { method: 'POST', body })
    const result = await response.json()
    if (!response.ok) { showToast(result.error ?? 'Could not upload image', 'error'); return }
    setForm(f => ({ ...f, cover_image: result.url }))
    showToast('Image uploaded')
  }

  const filtered = tours.filter(t =>
    t.title.toLowerCase().includes(search.toLowerCase()) ||
    (t.category ?? '').includes(search.toLowerCase())
  )

  // list item component for included/excluded/highlights
  const ListEditor = ({
    label, items, onChange
  }: { label: string; items: string[]; onChange: (v: string[]) => void }) => {
    const [input, setInput] = useState('')
    return (
      <div>
        <label className="text-xs text-yoru-text-muted uppercase tracking-wide block mb-1.5">{label}</label>
        <div className="flex gap-2 mb-2">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); if (input.trim()) { onChange([...items, input.trim()]); setInput('') } } }}
            placeholder="Type and press Enter"
            className="flex-1 px-3 py-2 rounded-lg glass border border-yoru-border bg-transparent text-white text-xs placeholder:text-yoru-text-muted focus:outline-none focus:border-yoru-blue/50"
          />
          <button type="button" onClick={() => { if (input.trim()) { onChange([...items, input.trim()]); setInput('') } }}
            className="px-3 py-2 rounded-lg bg-yoru-blue/20 text-yoru-blue text-xs hover:bg-yoru-blue/30 transition-colors">
            Add
          </button>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {items.map((item, i) => (
            <span key={i} className="flex items-center gap-1 px-2.5 py-1 rounded-full glass border border-yoru-border text-xs text-white">
              {item}
              <button onClick={() => onChange(items.filter((_, j) => j !== i))} className="text-yoru-text-muted hover:text-yoru-pink transition-colors"><X size={10} /></button>
            </span>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 lg:p-8 max-w-7xl">
      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={cn(
              'fixed top-6 right-6 z-[100] flex items-center gap-2 px-4 py-3 rounded-xl text-sm shadow-lg',
              toast.type === 'success'
                ? 'bg-green-500/20 border border-green-500/30 text-green-400'
                : 'bg-yoru-pink/20 border border-yoru-pink/30 text-yoru-pink'
            )}
          >
            {toast.type === 'success' ? <Check size={14} /> : <AlertCircle size={14} />}
            {toast.msg}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-2xl text-white">Tours</h1>
          <p className="text-xs text-yoru-text-muted mt-0.5">{tours.length} total</p>
        </div>
        <Button size="sm" onClick={openCreate} disabled={readOnly}>
          <Plus size={14} /> New Tour
        </Button>
      </div>

      {/* Search */}
      <div className="relative mb-6 max-w-sm">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-yoru-text-muted" />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search tours..."
          className="w-full pl-9 pr-4 py-2.5 rounded-xl glass border border-yoru-border bg-transparent text-white text-sm placeholder:text-yoru-text-muted focus:outline-none focus:border-yoru-blue/50"
        />
      </div>

      {/* Table */}
      <div className="glass border border-yoru-border rounded-xl overflow-hidden">
        {loading ? (
          <div className="p-6 space-y-3">{Array.from({ length: 5 }).map((_, i) => <div key={i} className="h-12 shimmer rounded" />)}</div>
        ) : filtered.length === 0 ? (
          <div className="p-16 text-center">
            <p className="text-3xl mb-3">⛩️</p>
            <p className="text-yoru-text-muted text-sm">No tours found</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-yoru-border text-[10px] text-yoru-text-muted uppercase tracking-widest">
                  <th className="text-left p-4">Tour</th>
                  <th className="text-left p-4 hidden lg:table-cell">Destination</th>
                  <th className="text-left p-4 hidden md:table-cell">Category</th>
                  <th className="text-right p-4">Price</th>
                  <th className="text-center p-4">Status</th>
                  <th className="text-right p-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(tour => (
                  <tr key={tour.id} className="border-b border-yoru-border last:border-none hover:bg-yoru-muted/20 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        {tour.cover_image && (
                          <div className="w-12 h-8 rounded-lg overflow-hidden flex-shrink-0">
                            <img src={tour.cover_image} alt="" className="object-cover w-full h-full" />
                          </div>
                        )}
                        <div>
                          <p className="text-white text-xs font-medium">{tour.title}</p>
                          <p className="text-yoru-text-muted text-[10px]">{tour.duration_days}d · max {tour.max_group_size}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-yoru-text-secondary text-xs hidden lg:table-cell">
                      {(tour as any).destination?.name ?? '—'}
                    </td>
                    <td className="p-4 hidden md:table-cell">
                      <span className="px-2 py-0.5 rounded-full text-[10px] glass border border-yoru-border text-yoru-text-secondary capitalize">
                        {tour.category}
                      </span>
                    </td>
                    <td className="p-4 text-right text-white text-xs">{formatPrice(tour.price_per_person)}</td>
                    <td className="p-4 text-center">
                      <span className={cn('px-2 py-0.5 rounded-full text-[10px]',
                        tour.is_active ? 'text-green-400 bg-green-400/10' : 'text-yoru-text-muted bg-yoru-muted/40'
                      )}>
                        {tour.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-end gap-1">
                        <a href={`/tours/${tour.slug}`} target="_blank" rel="noopener noreferrer"
                          className="p-1.5 rounded hover:bg-yoru-muted/40 text-yoru-text-muted hover:text-yoru-blue transition-all">
                          <Eye size={13} />
                        </a>
                        <button onClick={() => openEdit(tour)} disabled={readOnly}
                          className="p-1.5 rounded hover:bg-yoru-muted/40 text-yoru-text-muted hover:text-white transition-all">
                          <Edit size={13} />
                        </button>
                        <button onClick={() => { if (readOnly) showToast('Demo admin is read-only', 'error'); else setDeleteId(tour.id) }} disabled={readOnly}
                          className="p-1.5 rounded hover:bg-yoru-muted/40 text-yoru-text-muted hover:text-yoru-pink transition-all">
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Delete confirm modal */}
      <AnimatePresence>
        {deleteId && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="glass border border-yoru-border rounded-2xl p-6 max-w-sm w-full"
            >
              <h3 className="font-display text-xl text-white mb-2">Delete tour?</h3>
              <p className="text-sm text-yoru-text-secondary mb-6">
                This will permanently delete the tour and all associated data. This cannot be undone.
              </p>
              <div className="flex gap-3">
                <button onClick={() => setDeleteId(null)}
                  className="flex-1 py-2.5 rounded-xl glass border border-yoru-border text-sm text-white hover:border-yoru-blue/40 transition-all">
                  Cancel
                </button>
                <button onClick={() => handleDelete(deleteId)}
                  className="flex-1 py-2.5 rounded-xl bg-yoru-pink/20 border border-yoru-pink/30 text-yoru-pink text-sm hover:bg-yoru-pink/30 transition-all">
                  Delete
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Create / Edit modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 overflow-y-auto py-8 px-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="glass border border-yoru-border rounded-2xl w-full max-w-2xl my-auto"
            >
              {/* Modal header */}
              <div className="flex items-center justify-between p-6 border-b border-yoru-border">
                <h2 className="font-display text-xl text-white">
                  {editTour ? 'Edit Tour' : 'New Tour'}
                </h2>
                <button onClick={() => setModalOpen(false)} className="text-yoru-text-muted hover:text-white transition-colors">
                  <X size={18} />
                </button>
              </div>

              {/* Modal body */}
              <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">
                {/* Row: destination + category */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-yoru-text-muted uppercase tracking-wide block mb-1.5">
                      Destination <span className="text-yoru-pink">*</span>
                    </label>
                    <select
                      value={form.destination_id}
                      onChange={e => setForm(f => ({ ...f, destination_id: e.target.value }))}
                      className="w-full px-3 py-2.5 rounded-lg glass border border-yoru-border bg-yoru-card text-white text-sm focus:outline-none focus:border-yoru-blue/50 [color-scheme:dark]"
                    >
                      <option value="">Select destination</option>
                      {destinations.map(d => (
                        <option key={d.id} value={d.id}>{d.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-yoru-text-muted uppercase tracking-wide block mb-1.5">Category</label>
                    <select
                      value={form.category}
                      onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                      className="w-full px-3 py-2.5 rounded-lg glass border border-yoru-border bg-yoru-card text-white text-sm focus:outline-none focus:border-yoru-blue/50 [color-scheme:dark]"
                    >
                      {CATEGORIES.map(c => <option key={c} value={c} className="capitalize">{c}</option>)}
                    </select>
                  </div>
                </div>

                {/* Title */}
                <div>
                  <label className="text-xs text-yoru-text-muted uppercase tracking-wide block mb-1.5">
                    Title <span className="text-yoru-pink">*</span>
                  </label>
                  <input
                    value={form.title}
                    onChange={e => setForm(f => ({ ...f, title: e.target.value, slug: slugify(e.target.value) }))}
                    placeholder="Tokyo After Dark"
                    className="w-full px-3 py-2.5 rounded-lg glass border border-yoru-border bg-transparent text-white text-sm placeholder:text-yoru-text-muted focus:outline-none focus:border-yoru-blue/50"
                  />
                </div>

                {/* Slug */}
                <div>
                  <label className="text-xs text-yoru-text-muted uppercase tracking-wide block mb-1.5">Slug</label>
                  <input
                    value={form.slug}
                    onChange={e => setForm(f => ({ ...f, slug: e.target.value }))}
                    placeholder="tokyo-after-dark"
                    className="w-full px-3 py-2.5 rounded-lg glass border border-yoru-border bg-transparent text-white text-sm font-mono placeholder:text-yoru-text-muted focus:outline-none focus:border-yoru-blue/50"
                  />
                </div>

                {/* Short description */}
                <div>
                  <label className="text-xs text-yoru-text-muted uppercase tracking-wide block mb-1.5">Short Description</label>
                  <textarea
                    value={form.short_description}
                    onChange={e => setForm(f => ({ ...f, short_description: e.target.value }))}
                    rows={2}
                    placeholder="One line summary shown on cards"
                    className="w-full px-3 py-2.5 rounded-lg glass border border-yoru-border bg-transparent text-white text-sm placeholder:text-yoru-text-muted focus:outline-none focus:border-yoru-blue/50 resize-none"
                  />
                </div>

                {/* Full description */}
                <div>
                  <label className="text-xs text-yoru-text-muted uppercase tracking-wide block mb-1.5">Full Description</label>
                  <textarea
                    value={form.description}
                    onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                    rows={4}
                    placeholder="Detailed tour description…"
                    className="w-full px-3 py-2.5 rounded-lg glass border border-yoru-border bg-transparent text-white text-sm placeholder:text-yoru-text-muted focus:outline-none focus:border-yoru-blue/50 resize-none"
                  />
                </div>

                {/* Cover image */}
                <div>
                  <label className="text-xs text-yoru-text-muted uppercase tracking-wide block mb-1.5">Cover Image URL</label>
                  <input
                    value={form.cover_image}
                    onChange={e => setForm(f => ({ ...f, cover_image: e.target.value }))}
                    placeholder="/images/tours/tokyo-after-dark.webp or uploaded image URL"
                    className="w-full px-3 py-2.5 rounded-lg glass border border-yoru-border bg-transparent text-white text-sm placeholder:text-yoru-text-muted focus:outline-none focus:border-yoru-blue/50"
                  />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={event => {
                      const file = event.target.files?.[0]
                      if (file) void uploadCoverImage(file)
                      event.currentTarget.value = ''
                    }}
                    className="mt-2 block w-full text-xs text-yoru-text-muted file:mr-3 file:rounded-lg file:border-0 file:bg-yoru-blue/20 file:px-3 file:py-2 file:text-yoru-blue"
                  />
                  {form.cover_image && (
                    <div className="mt-2 relative w-full h-28 rounded-lg overflow-hidden">
                      <img src={form.cover_image} alt="preview" className="object-cover w-full h-full" />
                    </div>
                  )}
                </div>

                {/* Row: duration, group size, difficulty */}
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs text-yoru-text-muted uppercase tracking-wide block mb-1.5">Days</label>
                    <input type="number" min={1} value={form.duration_days}
                      onChange={e => setForm(f => ({ ...f, duration_days: +e.target.value }))}
                      className="w-full px-3 py-2.5 rounded-lg glass border border-yoru-border bg-transparent text-white text-sm focus:outline-none focus:border-yoru-blue/50"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-yoru-text-muted uppercase tracking-wide block mb-1.5">Max Group</label>
                    <input type="number" min={1} value={form.max_group_size}
                      onChange={e => setForm(f => ({ ...f, max_group_size: +e.target.value }))}
                      className="w-full px-3 py-2.5 rounded-lg glass border border-yoru-border bg-transparent text-white text-sm focus:outline-none focus:border-yoru-blue/50"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-yoru-text-muted uppercase tracking-wide block mb-1.5">Difficulty</label>
                    <select value={form.difficulty}
                      onChange={e => setForm(f => ({ ...f, difficulty: e.target.value as any }))}
                      className="w-full px-3 py-2.5 rounded-lg glass border border-yoru-border bg-yoru-card text-white text-sm focus:outline-none focus:border-yoru-blue/50 [color-scheme:dark]"
                    >
                      {DIFFICULTIES.map(d => <option key={d} value={d} className="capitalize">{d}</option>)}
                    </select>
                  </div>
                </div>

                {/* Row: price, original price */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-yoru-text-muted uppercase tracking-wide block mb-1.5">
                      Price / Person (USD) <span className="text-yoru-pink">*</span>
                    </label>
                    <input type="number" min={0} value={form.price_per_person}
                      onChange={e => setForm(f => ({ ...f, price_per_person: +e.target.value }))}
                      className="w-full px-3 py-2.5 rounded-lg glass border border-yoru-border bg-transparent text-white text-sm focus:outline-none focus:border-yoru-blue/50"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-yoru-text-muted uppercase tracking-wide block mb-1.5">Original Price (optional)</label>
                    <input type="number" min={0} value={form.original_price ?? ''}
                      onChange={e => setForm(f => ({ ...f, original_price: e.target.value ? +e.target.value : null }))}
                      placeholder="Leave blank if no discount"
                      className="w-full px-3 py-2.5 rounded-lg glass border border-yoru-border bg-transparent text-white text-sm placeholder:text-yoru-text-muted focus:outline-none focus:border-yoru-blue/50"
                    />
                  </div>
                </div>

                {/* Meeting point */}
                <div>
                  <label className="text-xs text-yoru-text-muted uppercase tracking-wide block mb-1.5">Meeting Point</label>
                  <input value={form.meeting_point}
                    onChange={e => setForm(f => ({ ...f, meeting_point: e.target.value }))}
                    placeholder="e.g. Shinjuku Station East Exit"
                    className="w-full px-3 py-2.5 rounded-lg glass border border-yoru-border bg-transparent text-white text-sm placeholder:text-yoru-text-muted focus:outline-none focus:border-yoru-blue/50"
                  />
                </div>

                {/* List editors */}
                <ListEditor label="Highlights" items={form.highlights}
                  onChange={v => setForm(f => ({ ...f, highlights: v }))} />
                <ListEditor label="What's Included" items={form.included}
                  onChange={v => setForm(f => ({ ...f, included: v }))} />
                <ListEditor label="Not Included" items={form.excluded}
                  onChange={v => setForm(f => ({ ...f, excluded: v }))} />

                {/* Toggles */}
                <div className="flex gap-6">
                  {[
                    { key: 'is_featured', label: 'Featured' },
                    { key: 'is_active',   label: 'Active' },
                  ].map(toggle => (
                    <label key={toggle.key} className="flex items-center gap-2 cursor-pointer select-none">
                      <div
                        onClick={() => setForm(f => ({ ...f, [toggle.key]: !(f as any)[toggle.key] }))}
                        className={cn(
                          'w-9 h-5 rounded-full transition-colors relative',
                          (form as any)[toggle.key] ? 'bg-yoru-blue' : 'bg-yoru-muted'
                        )}
                      >
                        <div className={cn(
                          'absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform',
                          (form as any)[toggle.key] ? 'translate-x-4' : 'translate-x-0.5'
                        )} />
                      </div>
                      <span className="text-sm text-yoru-text-secondary">{toggle.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Modal footer */}
              <div className="flex items-center justify-end gap-3 p-6 border-t border-yoru-border">
                <button onClick={() => setModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl glass border border-yoru-border text-sm text-white hover:border-yoru-blue/40 transition-all">
                  Cancel
                </button>
                <Button onClick={handleSave} loading={saving} size="sm">
                  {editTour ? 'Save Changes' : 'Create Tour'}
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

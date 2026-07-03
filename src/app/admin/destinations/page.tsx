'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Edit, Trash2, Eye, Search, X, Check, AlertCircle } from 'lucide-react'
import { Button } from '@/components/shared'
import { cn } from '@/lib/utils'
import type { Destination } from '@/types'
import { useAdminAccess } from '@/hooks/useAdminAccess'

const EMPTY_DEST = {
  name: '', name_ja: '', slug: '', region: '',
  short_description: '', description: '',
  cover_image: '', gallery: [] as string[],
  highlights: [] as string[],
  best_season: '', avg_temp: '',
  language: 'Japanese / English', currency: 'JPY',
  timezone: 'JST (UTC+9)',
  is_featured: false,
}

const slugify = (s: string) =>
  s.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '').replace(/--+/g, '-').trim()

export default function AdminDestinationsPage() {
  const { readOnly } = useAdminAccess()
  const [destinations, setDestinations] = useState<Destination[]>([])
  const [loading,      setLoading]      = useState(true)
  const [search,       setSearch]       = useState('')
  const [modalOpen,    setModalOpen]    = useState(false)
  const [editDest,     setEditDest]     = useState<Destination | null>(null)
  const [form,         setForm]         = useState({ ...EMPTY_DEST })
  const [saving,       setSaving]       = useState(false)
  const [deleteId,     setDeleteId]     = useState<string | null>(null)
  const [toast,        setToast]        = useState<{ msg: string; type: 'success' | 'error' } | null>(null)
  const [galleryInput, setGalleryInput] = useState('')

  const showToast = (msg: string, type: 'success' | 'error' = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3000)
  }

  useEffect(() => {
    async function load() {
      try {
        const response = await fetch('/api/admin/destinations')
        const result = await response.json()
        if (!response.ok) throw new Error(result.error ?? 'Could not load destinations')
        setDestinations((result.destinations as Destination[]) ?? [])
      } catch (error) {
        showToast(error instanceof Error ? error.message : 'Could not load destinations', 'error')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  function openCreate() {
    if (readOnly) { showToast('Demo admin is read-only', 'error'); return }
    setEditDest(null)
    setForm({ ...EMPTY_DEST })
    setModalOpen(true)
  }

  function openEdit(dest: Destination) {
    if (readOnly) { showToast('Demo admin is read-only', 'error'); return }
    setEditDest(dest)
    setForm({
      name:              dest.name,
      name_ja:           dest.name_ja,
      slug:              dest.slug,
      region:            dest.region,
      short_description: dest.short_description,
      description:       dest.description,
      cover_image:       dest.cover_image,
      gallery:           dest.gallery ?? [],
      highlights:        dest.highlights ?? [],
      best_season:       dest.best_season ?? '',
      avg_temp:          dest.avg_temp ?? '',
      language:          dest.language ?? 'Japanese / English',
      currency:          dest.currency ?? 'JPY',
      timezone:          dest.timezone ?? 'JST (UTC+9)',
      is_featured:       dest.is_featured,
    })
    setModalOpen(true)
  }

  async function handleSave() {
    if (readOnly) { showToast('Demo admin is read-only', 'error'); return }
    if (!form.name || !form.region || !form.cover_image) {
      showToast('Name, region and cover image are required', 'error'); return
    }
    setSaving(true)
    const payload = { ...form, slug: form.slug || slugify(form.name) }

    if (editDest) {
      const response = await fetch('/api/admin/destinations', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: editDest.id, ...payload }),
      })
      const result = await response.json()
      if (!response.ok) { showToast(result.error ?? 'Could not update destination', 'error'); setSaving(false); return }
      setDestinations(prev => prev.map(d => d.id === editDest.id ? result.destination as Destination : d))
      showToast('Destination updated!')
    } else {
      const response = await fetch('/api/admin/destinations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const result = await response.json()
      if (!response.ok) { showToast(result.error ?? 'Could not create destination', 'error'); setSaving(false); return }
      setDestinations(prev => [...prev, result.destination as Destination])
      showToast('Destination created!')
    }
    setSaving(false)
    setModalOpen(false)
  }

  async function handleDelete(id: string) {
    if (readOnly) { showToast('Demo admin is read-only', 'error'); return }
    const response = await fetch('/api/admin/destinations', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    })
    const result = await response.json()
    if (!response.ok) { showToast(result.error ?? 'Could not delete destination', 'error'); return }
    setDestinations(prev => prev.filter(d => d.id !== id))
    setDeleteId(null)
    showToast('Destination deleted')
  }

  async function uploadImage(file: File, target: 'cover' | 'gallery') {
    if (readOnly) { showToast('Demo admin is read-only', 'error'); return }
    const body = new FormData()
    body.append('file', file)
    body.append('folder', 'destinations')
    const response = await fetch('/api/admin/uploads', { method: 'POST', body })
    const result = await response.json()
    if (!response.ok) { showToast(result.error ?? 'Could not upload image', 'error'); return }
    if (target === 'cover') setForm(f => ({ ...f, cover_image: result.url }))
    else setForm(f => ({ ...f, gallery: [...f.gallery, result.url] }))
    showToast('Image uploaded')
  }

  const filtered = destinations.filter(d =>
    d.name.toLowerCase().includes(search.toLowerCase()) ||
    d.region.toLowerCase().includes(search.toLowerCase())
  )

  const HighlightsEditor = () => {
    const [input, setInput] = useState('')
    return (
      <div>
        <label className="text-xs text-yoru-text-muted uppercase tracking-wide block mb-1.5">Highlights</label>
        <div className="flex gap-2 mb-2">
          <input value={input} onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); if (input.trim()) { setForm(f => ({ ...f, highlights: [...f.highlights, input.trim()] })); setInput('') } } }}
            placeholder="Type and press Enter"
            className="flex-1 px-3 py-2 rounded-lg glass border border-yoru-border bg-transparent text-white text-xs placeholder:text-yoru-text-muted focus:outline-none focus:border-yoru-blue/50"
          />
          <button type="button" onClick={() => { if (input.trim()) { setForm(f => ({ ...f, highlights: [...f.highlights, input.trim()] })); setInput('') } }}
            className="px-3 py-2 rounded-lg bg-yoru-blue/20 text-yoru-blue text-xs hover:bg-yoru-blue/30 transition-colors">Add</button>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {form.highlights.map((h, i) => (
            <span key={i} className="flex items-center gap-1 px-2.5 py-1 rounded-full glass border border-yoru-border text-xs text-white">
              {h}
              <button onClick={() => setForm(f => ({ ...f, highlights: f.highlights.filter((_, j) => j !== i) }))}
                className="text-yoru-text-muted hover:text-yoru-pink transition-colors"><X size={10} /></button>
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
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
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
          <h1 className="font-display text-2xl text-white">Destinations</h1>
          <p className="text-xs text-yoru-text-muted mt-0.5">{destinations.length} total</p>
        </div>
        <Button size="sm" onClick={openCreate} disabled={readOnly}><Plus size={14} /> New Destination</Button>
      </div>

      {/* Search */}
      <div className="relative mb-6 max-w-sm">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-yoru-text-muted" />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search destinations..."
          className="w-full pl-9 pr-4 py-2.5 rounded-xl glass border border-yoru-border bg-transparent text-white text-sm placeholder:text-yoru-text-muted focus:outline-none focus:border-yoru-blue/50"
        />
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => <div key={i} className="aspect-[4/3] shimmer rounded-xl" />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-3xl mb-3">🗾</p>
          <p className="text-yoru-text-muted text-sm">No destinations found</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((dest, i) => (
            <motion.div
              key={dest.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass border border-yoru-border rounded-xl overflow-hidden group hover:border-yoru-blue/30 transition-all"
            >
              <div className="relative h-36 overflow-hidden">
                {dest.cover_image ? (
                  <img src={dest.cover_image} alt={dest.name} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <div className="w-full h-full bg-yoru-muted flex items-center justify-center text-yoru-text-muted text-xs">No image</div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-yoru-black/80 to-transparent" />
                <div className="absolute bottom-3 left-4">
                  <p className="ja text-xs text-yoru-blue">{dest.name_ja}</p>
                  <p className="text-white font-medium">{dest.name}</p>
                </div>
                {dest.is_featured && (
                  <span className="absolute top-2 right-2 text-[10px] px-2 py-0.5 rounded bg-yoru-blue text-yoru-black font-medium">
                    Featured
                  </span>
                )}
              </div>
              <div className="p-4">
                <p className="text-xs text-yoru-text-secondary mb-1">{dest.region}</p>
                <p className="text-xs text-yoru-text-muted line-clamp-2">{dest.short_description}</p>
                <div className="flex items-center justify-end gap-1 mt-3">
                  <a href={`/destinations/${dest.slug}`} target="_blank" rel="noopener noreferrer"
                    className="p-1.5 rounded hover:bg-yoru-muted/40 text-yoru-text-muted hover:text-yoru-blue transition-all">
                    <Eye size={13} />
                  </a>
                  <button onClick={() => openEdit(dest)} disabled={readOnly}
                    className="p-1.5 rounded hover:bg-yoru-muted/40 text-yoru-text-muted hover:text-white transition-all">
                    <Edit size={13} />
                  </button>
                  <button onClick={() => { if (readOnly) showToast('Demo admin is read-only', 'error'); else setDeleteId(dest.id) }} disabled={readOnly}
                    className="p-1.5 rounded hover:bg-yoru-muted/40 text-yoru-text-muted hover:text-yoru-pink transition-all">
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Delete confirm */}
      <AnimatePresence>
        {deleteId && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
            <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }}
              className="glass border border-yoru-border rounded-2xl p-6 max-w-sm w-full">
              <h3 className="font-display text-xl text-white mb-2">Delete destination?</h3>
              <p className="text-sm text-yoru-text-secondary mb-6">
                This will also delete all tours associated with this destination.
              </p>
              <div className="flex gap-3">
                <button onClick={() => setDeleteId(null)}
                  className="flex-1 py-2.5 rounded-xl glass border border-yoru-border text-sm text-white hover:border-yoru-blue/40 transition-all">Cancel</button>
                <button onClick={() => handleDelete(deleteId)}
                  className="flex-1 py-2.5 rounded-xl bg-yoru-pink/20 border border-yoru-pink/30 text-yoru-pink text-sm hover:bg-yoru-pink/30 transition-all">Delete</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Create / Edit modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 overflow-y-auto py-8 px-4">
            <motion.div initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95 }}
              className="glass border border-yoru-border rounded-2xl w-full max-w-2xl my-auto">
              <div className="flex items-center justify-between p-6 border-b border-yoru-border">
                <h2 className="font-display text-xl text-white">{editDest ? 'Edit Destination' : 'New Destination'}</h2>
                <button onClick={() => setModalOpen(false)} className="text-yoru-text-muted hover:text-white transition-colors"><X size={18} /></button>
              </div>

              <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">
                {/* Name + Japanese name */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-yoru-text-muted uppercase tracking-wide block mb-1.5">Name (English) <span className="text-yoru-pink">*</span></label>
                    <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value, slug: slugify(e.target.value) }))}
                      placeholder="Tokyo"
                      className="w-full px-3 py-2.5 rounded-lg glass border border-yoru-border bg-transparent text-white text-sm placeholder:text-yoru-text-muted focus:outline-none focus:border-yoru-blue/50"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-yoru-text-muted uppercase tracking-wide block mb-1.5">Name (Japanese)</label>
                    <input value={form.name_ja} onChange={e => setForm(f => ({ ...f, name_ja: e.target.value }))}
                      placeholder="東京"
                      className="w-full px-3 py-2.5 rounded-lg glass border border-yoru-border bg-transparent text-white text-sm ja placeholder:text-yoru-text-muted focus:outline-none focus:border-yoru-blue/50"
                    />
                  </div>
                </div>

                {/* Slug + Region */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-yoru-text-muted uppercase tracking-wide block mb-1.5">Slug</label>
                    <input value={form.slug} onChange={e => setForm(f => ({ ...f, slug: e.target.value }))}
                      placeholder="tokyo"
                      className="w-full px-3 py-2.5 rounded-lg glass border border-yoru-border bg-transparent text-white text-sm font-mono placeholder:text-yoru-text-muted focus:outline-none focus:border-yoru-blue/50"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-yoru-text-muted uppercase tracking-wide block mb-1.5">Region <span className="text-yoru-pink">*</span></label>
                    <input value={form.region} onChange={e => setForm(f => ({ ...f, region: e.target.value }))}
                      placeholder="Kanto"
                      className="w-full px-3 py-2.5 rounded-lg glass border border-yoru-border bg-transparent text-white text-sm placeholder:text-yoru-text-muted focus:outline-none focus:border-yoru-blue/50"
                    />
                  </div>
                </div>

                {/* Short description */}
                <div>
                  <label className="text-xs text-yoru-text-muted uppercase tracking-wide block mb-1.5">Short Description</label>
                  <input value={form.short_description} onChange={e => setForm(f => ({ ...f, short_description: e.target.value }))}
                    placeholder="One line tagline"
                    className="w-full px-3 py-2.5 rounded-lg glass border border-yoru-border bg-transparent text-white text-sm placeholder:text-yoru-text-muted focus:outline-none focus:border-yoru-blue/50"
                  />
                </div>

                {/* Full description */}
                <div>
                  <label className="text-xs text-yoru-text-muted uppercase tracking-wide block mb-1.5">Full Description</label>
                  <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                    rows={4} placeholder="Full destination description…"
                    className="w-full px-3 py-2.5 rounded-lg glass border border-yoru-border bg-transparent text-white text-sm placeholder:text-yoru-text-muted focus:outline-none focus:border-yoru-blue/50 resize-none"
                  />
                </div>

                {/* Cover image */}
                <div>
                  <label className="text-xs text-yoru-text-muted uppercase tracking-wide block mb-1.5">Cover Image URL <span className="text-yoru-pink">*</span></label>
                  <input value={form.cover_image} onChange={e => setForm(f => ({ ...f, cover_image: e.target.value }))}
                    placeholder="/images/cities/tokyo-2026.webp or uploaded image URL"
                    className="w-full px-3 py-2.5 rounded-lg glass border border-yoru-border bg-transparent text-white text-sm placeholder:text-yoru-text-muted focus:outline-none focus:border-yoru-blue/50"
                  />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={event => {
                      const file = event.target.files?.[0]
                      if (file) void uploadImage(file, 'cover')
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

                {/* Gallery URLs */}
                <div>
                  <label className="text-xs text-yoru-text-muted uppercase tracking-wide block mb-1.5">Gallery Image URLs</label>
                  <div className="flex gap-2 mb-2">
                    <input value={galleryInput} onChange={e => setGalleryInput(e.target.value)}
                      onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); if (galleryInput.trim()) { setForm(f => ({ ...f, gallery: [...f.gallery, galleryInput.trim()] })); setGalleryInput('') } } }}
                      placeholder="Image URL and press Enter"
                      className="flex-1 px-3 py-2 rounded-lg glass border border-yoru-border bg-transparent text-white text-xs placeholder:text-yoru-text-muted focus:outline-none focus:border-yoru-blue/50"
                    />
                    <button type="button" onClick={() => { if (galleryInput.trim()) { setForm(f => ({ ...f, gallery: [...f.gallery, galleryInput.trim()] })); setGalleryInput('') } }}
                      className="px-3 py-2 rounded-lg bg-yoru-blue/20 text-yoru-blue text-xs hover:bg-yoru-blue/30">Add</button>
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={event => {
                      const file = event.target.files?.[0]
                      if (file) void uploadImage(file, 'gallery')
                      event.currentTarget.value = ''
                    }}
                    className="mb-3 block w-full text-xs text-yoru-text-muted file:mr-3 file:rounded-lg file:border-0 file:bg-yoru-blue/20 file:px-3 file:py-2 file:text-yoru-blue"
                  />
                  <div className="flex flex-wrap gap-2">
                    {form.gallery.map((url, i) => (
                      <div key={i} className="relative group/thumb">
                        <img src={url} alt="" className="w-16 h-12 object-cover rounded-lg" />
                        <button onClick={() => setForm(f => ({ ...f, gallery: f.gallery.filter((_, j) => j !== i) }))}
                          className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-yoru-pink flex items-center justify-center opacity-0 group-hover/thumb:opacity-100 transition-opacity">
                          <X size={8} className="text-white" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Best season + avg temp */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-yoru-text-muted uppercase tracking-wide block mb-1.5">Best Season</label>
                    <input value={form.best_season} onChange={e => setForm(f => ({ ...f, best_season: e.target.value }))}
                      placeholder="March–May · October–November"
                      className="w-full px-3 py-2.5 rounded-lg glass border border-yoru-border bg-transparent text-white text-sm placeholder:text-yoru-text-muted focus:outline-none focus:border-yoru-blue/50"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-yoru-text-muted uppercase tracking-wide block mb-1.5">Avg Temperature</label>
                    <input value={form.avg_temp} onChange={e => setForm(f => ({ ...f, avg_temp: e.target.value }))}
                      placeholder="15°C annual average"
                      className="w-full px-3 py-2.5 rounded-lg glass border border-yoru-border bg-transparent text-white text-sm placeholder:text-yoru-text-muted focus:outline-none focus:border-yoru-blue/50"
                    />
                  </div>
                </div>

                <HighlightsEditor />

                {/* Featured toggle */}
                <label className="flex items-center gap-3 cursor-pointer select-none">
                  <div onClick={() => setForm(f => ({ ...f, is_featured: !f.is_featured }))}
                    className={cn('w-9 h-5 rounded-full transition-colors relative cursor-pointer', form.is_featured ? 'bg-yoru-blue' : 'bg-yoru-muted')}>
                    <div className={cn('absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform', form.is_featured ? 'translate-x-4' : 'translate-x-0.5')} />
                  </div>
                  <span className="text-sm text-yoru-text-secondary">Featured destination</span>
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 p-6 border-t border-yoru-border">
                <button onClick={() => setModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl glass border border-yoru-border text-sm text-white hover:border-yoru-blue/40 transition-all">Cancel</button>
                <Button onClick={handleSave} loading={saving} size="sm">
                  {editDest ? 'Save Changes' : 'Create Destination'}
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

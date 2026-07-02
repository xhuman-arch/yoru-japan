'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, MapPin, Clock, Ticket, Lightbulb } from 'lucide-react'
import type { HighlightDetail } from '@/data/highlights'

interface HighlightModalProps {
  highlight: HighlightDetail | null
  onClose: () => void
}

export function HighlightModal({ highlight, onClose }: HighlightModalProps) {
  const [photoIndex, setPhotoIndex] = useState(0)

  // Reset photo index when highlight changes
  useEffect(() => {
    setPhotoIndex(0)
  }, [highlight?.id])

  // Close on Escape key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  // Prevent body scroll when open
  useEffect(() => {
    if (highlight) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [highlight])

  function prevPhoto() {
    if (!highlight) return
    setPhotoIndex(i => (i - 1 + highlight.photos.length) % highlight.photos.length)
  }

  function nextPhoto() {
    if (!highlight) return
    setPhotoIndex(i => (i + 1) % highlight.photos.length)
  }

  return (
    <AnimatePresence>
      {highlight && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0, y: 20 }}
            transition={{ type: 'spring', stiffness: 280, damping: 26 }}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-yoru-charcoal border border-yoru-border rounded-2xl shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            {/* ── Photo carousel ── */}
            <div className="relative aspect-[16/10] overflow-hidden rounded-t-2xl bg-yoru-black">
              <AnimatePresence mode="wait">
                <motion.img
                  key={photoIndex}
                  src={highlight.photos[photoIndex]}
                  alt={`${highlight.name} ${photoIndex + 1}`}
                  className="w-full h-full object-contain"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.25 }}
                />
              </AnimatePresence>

              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-yoru-black/60 via-transparent to-transparent pointer-events-none" />

              {/* Prev / Next arrows */}
              {highlight.photos.length > 1 && (
                <>
                  <button
                    onClick={prevPhoto}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full glass flex items-center justify-center text-white hover:bg-white/20 transition-all z-10"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    onClick={nextPhoto}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full glass flex items-center justify-center text-white hover:bg-white/20 transition-all z-10"
                  >
                    <ChevronRight size={18} />
                  </button>
                </>
              )}

              {/* Dot indicators */}
              {highlight.photos.length > 1 && (
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
                  {highlight.photos.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setPhotoIndex(i)}
                      className={`w-1.5 h-1.5 rounded-full transition-all ${
                        i === photoIndex ? 'bg-white w-4' : 'bg-white/40'
                      }`}
                    />
                  ))}
                </div>
              )}

              {/* Thumbnail strip */}
              <div className="absolute bottom-8 right-3 flex gap-1.5 z-10">
                {highlight.photos.map((photo, i) => (
                  <button
                    key={i}
                    onClick={() => setPhotoIndex(i)}
                    className={`relative w-10 h-7 rounded overflow-hidden border transition-all ${
                      i === photoIndex
                        ? 'border-yoru-blue opacity-100'
                        : 'border-transparent opacity-50 hover:opacity-80'
                    }`}
                  >
                    <img src={photo} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>

              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-3 right-3 w-9 h-9 rounded-full glass flex items-center justify-center text-white hover:bg-white/20 transition-all z-10"
              >
                <X size={16} />
              </button>
            </div>

            {/* ── Content ── */}
            <div className="p-6 space-y-6">
              {/* Header */}
              <div>
                <h2 className="font-display text-2xl lg:text-3xl text-white mb-1">
                  {highlight.name}
                </h2>
                {/* Quick info pills */}
                <div className="flex flex-wrap gap-2 mt-3">
                  <span className="flex items-center gap-1.5 text-xs text-yoru-blue bg-yoru-blue/10 border border-yoru-blue/20 px-3 py-1 rounded-full">
                    <Clock size={11} /> {highlight.best_time}
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-yoru-purple bg-yoru-purple/10 border border-yoru-purple/20 px-3 py-1 rounded-full">
                    <Ticket size={11} /> {highlight.entry_fee}
                  </span>
                </div>
              </div>

              {/* Description */}
              <div>
                <p className="text-yoru-text-secondary leading-relaxed text-sm">
                  {highlight.description}
                </p>
              </div>

              {/* Tips */}
              {highlight.tips.length > 0 && (
                <div>
                  <h3 className="flex items-center gap-2 text-sm font-medium text-white mb-3">
                    <Lightbulb size={14} className="text-amber-400" />
                    Insider Tips
                  </h3>
                  <div className="space-y-3">
                    {highlight.tips.map((tip, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.07 }}
                        className="p-3.5 rounded-xl bg-amber-400/5 border border-amber-400/15"
                      >
                        <p className="text-xs font-medium text-amber-400 mb-1">{tip.title}</p>
                        <p className="text-xs text-yoru-text-secondary leading-relaxed">{tip.body}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* Nearby */}
              {highlight.nearby.length > 0 && (
                <div>
                  <h3 className="flex items-center gap-2 text-sm font-medium text-white mb-3">
                    <MapPin size={14} className="text-yoru-pink" />
                    Nearby Attractions
                  </h3>
                  <div className="space-y-2">
                    {highlight.nearby.map((place, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between py-2.5 px-3.5 rounded-lg glass border border-yoru-border"
                      >
                        <span className="text-sm text-white">{place.name}</span>
                        <span className="text-xs text-yoru-blue bg-yoru-blue/10 px-2.5 py-0.5 rounded-full flex-shrink-0 ml-3">
                          {place.distance}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

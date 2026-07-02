'use client'

import { use, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Sun, Globe, Clock, ArrowRight, ChevronRight, ChevronLeft, ExternalLink } from 'lucide-react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { TourCard, SectionHeading } from '@/components/shared'
import { HighlightModal } from '@/components/destinations/HighlightModal'
import { destinations, tours } from '@/data'
import { getHighlightsByDestination, findHighlight, type HighlightDetail } from '@/data/highlights'

export default function DestinationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = use(params)
  const destination = destinations.find(d => d.slug === slug)
  const [activeImage, setActiveImage] = useState(0)
  const [selectedHighlight, setSelectedHighlight] = useState<HighlightDetail | null>(null)

  const relatedTours   = tours.filter(t => t.destination_id === destination?.id)
  const highlightData  = destination ? getHighlightsByDestination(destination.id) : []

  if (!destination) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <p className="text-5xl mb-4">🗾</p>
            <p className="font-display text-2xl text-white mb-2">Destination not found</p>
            <Link href="/destinations" className="text-yoru-blue hover:text-yoru-cyan transition-colors">
              ← Back to destinations
            </Link>
          </div>
        </div>
      </>
    )
  }

  const allImages = [destination.cover_image, ...destination.gallery]
  const destinationId = destination.id

  function handleHighlightClick(highlightName: string) {
    const detail = findHighlight(destinationId, highlightName)
    if (detail) setSelectedHighlight(detail)
  }

  function prevImage() {
    setActiveImage(i => (i - 1 + allImages.length) % allImages.length)
  }

  function nextImage() {
    setActiveImage(i => (i + 1) % allImages.length)
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen pb-24">

        {/* ── Cinematic hero ── */}
        <div className="relative h-[70vh] min-h-[500px] flex items-end overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeImage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0"
            >
              <Image
                src={allImages[activeImage]}
                alt={destination.name}
                fill
                priority
                className="object-cover"
                sizes="100vw"
              />
            </motion.div>
          </AnimatePresence>

          <div className="absolute inset-0 bg-gradient-to-t from-yoru-black via-yoru-black/20 to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-yoru-black/60 to-transparent z-10" />

          {/* Neon glow */}
          <div className="absolute top-1/3 right-1/4 w-64 h-64 rounded-full bg-yoru-blue/10 blur-[80px] pointer-events-none z-10" />

          {/* Breadcrumb */}
          <div className="absolute top-24 left-0 right-0 max-w-7xl mx-auto px-6 lg:px-8 z-20">
            <div className="flex items-center gap-2 text-xs text-yoru-text-muted">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight size={12} />
              <Link href="/destinations" className="hover:text-white transition-colors">Destinations</Link>
              <ChevronRight size={12} />
              <span className="text-white">{destination.name}</span>
            </div>
          </div>

          {/* Hero content */}
          <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-8 pb-12 w-full">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
              <p className="ja text-yoru-blue text-2xl mb-2 tracking-widest">{destination.name_ja}</p>
              <h1 className="font-display text-6xl lg:text-8xl text-white mb-3">{destination.name}</h1>
              <p className="text-yoru-text-secondary text-lg max-w-xl">{destination.short_description}</p>
            </motion.div>
          </div>

          {/* ── Thumbnail strip (FIXED — z-30, pointer-events, relative positioning) ── */}
          {allImages.length > 1 && (
            <div className="absolute bottom-5 right-5 z-30 flex items-center gap-2">
              {/* Prev arrow */}
              <button
                onClick={prevImage}
                className="w-7 h-7 rounded-full glass flex items-center justify-center text-white hover:bg-white/20 transition-all"
              >
                <ChevronLeft size={14} />
              </button>

              {/* Thumbnails */}
              <div className="flex gap-1.5">
                {allImages.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveImage(i)}
                    className={`relative w-14 h-10 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                      activeImage === i
                        ? 'border-yoru-blue opacity-100 shadow-neon-blue'
                        : 'border-transparent opacity-50 hover:opacity-90 hover:border-white/40'
                    }`}
                  >
                    <Image src={img} alt="" fill className="object-cover" sizes="56px" />
                  </button>
                ))}
              </div>

              {/* Next arrow */}
              <button
                onClick={nextImage}
                className="w-7 h-7 rounded-full glass flex items-center justify-center text-white hover:bg-white/20 transition-all"
              >
                <ChevronRight size={14} />
              </button>
            </div>
          )}
        </div>

        {/* ── Main content ── */}
        <div className="max-w-7xl mx-auto px-6 lg:px-8 mt-12">
          <div className="grid lg:grid-cols-3 gap-12">

            {/* LEFT */}
            <div className="lg:col-span-2 space-y-12">

              {/* Description */}
              <div>
                <h2 className="font-display text-3xl text-white mb-5">About {destination.name}</h2>
                <p className="text-yoru-text-secondary leading-relaxed text-base">
                  {destination.description}
                </p>
              </div>

              {/* ── Must-See Highlights (clickable → modal) ── */}
              {destination.highlights.length > 0 && (
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="font-display text-3xl text-white">Must-See Highlights</h2>
                  </div>
                  <p className="text-xs text-yoru-text-muted mb-6 flex items-center gap-1.5">
                    <ExternalLink size={11} />
                    Click any highlight to explore details, photos & tips
                  </p>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {destination.highlights.map((h, i) => {
                      const hasDetail = !!findHighlight(destination.id, h)
                      return (
                        <motion.button
                          key={i}
                          type="button"
                          initial={{ opacity: 0, x: -12 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.06 }}
                          onClick={() => handleHighlightClick(h)}
                          className={`flex items-center gap-3 p-4 rounded-xl glass border text-left w-full transition-all group ${
                            hasDetail
                              ? 'border-yoru-border hover:border-yoru-blue/50 hover:bg-yoru-blue/5 cursor-pointer'
                              : 'border-yoru-border opacity-70 cursor-default'
                          }`}
                        >
                          <div className={`w-2 h-2 rounded-full flex-shrink-0 transition-all ${
                            hasDetail
                              ? 'bg-yoru-blue group-hover:shadow-neon-blue'
                              : 'bg-yoru-muted'
                          }`} />
                          <span className={`text-sm transition-colors ${
                            hasDetail
                              ? 'text-yoru-text-secondary group-hover:text-white'
                              : 'text-yoru-text-muted'
                          }`}>
                            {h}
                          </span>
                          {hasDetail && (
                            <ArrowRight size={12} className="ml-auto text-yoru-text-muted group-hover:text-yoru-blue transition-all group-hover:translate-x-0.5" />
                          )}
                        </motion.button>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* Gallery */}
              {destination.gallery.length > 0 && (
                <div>
                  <h2 className="font-display text-3xl text-white mb-6">Gallery</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {destination.gallery.map((img, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.07 }}
                        className={`relative rounded-xl overflow-hidden group cursor-pointer ${
                          i === 0 ? 'col-span-2 aspect-video' : 'aspect-square'
                        }`}
                        onClick={() => setActiveImage(allImages.indexOf(img))}
                      >
                        <Image
                          src={img}
                          alt={`${destination.name} ${i + 1}`}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                          sizes="(max-width: 768px) 50vw, 33vw"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all flex items-center justify-center">
                          <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                            <div className="w-10 h-10 rounded-full glass flex items-center justify-center">
                              <ExternalLink size={14} className="text-white" />
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* Related Tours */}
              {relatedTours.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="font-display text-3xl text-white">
                      Tours in {destination.name}
                    </h2>
                    <Link
                      href={`/tours?destination=${destination.id}`}
                      className="flex items-center gap-1 text-sm text-yoru-blue hover:gap-2 transition-all"
                    >
                      View all <ArrowRight size={14} />
                    </Link>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    {relatedTours.map((tour, i) => (
                      <TourCard key={tour.id} tour={tour} index={i} />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* RIGHT: Info sidebar */}
            <div>
              <div className="sticky top-24 space-y-4">
                <div className="glass border border-yoru-border rounded-2xl p-6 space-y-4">
                  <h3 className="font-display text-xl text-white">Travel Info</h3>
                  {[
                    { icon: Sun,    label: 'Best Season', value: destination.best_season },
                    { icon: Clock,  label: 'Timezone',    value: destination.timezone },
                    { icon: Globe,  label: 'Language',    value: destination.language },
                    { icon: MapPin, label: 'Region',      value: destination.region },
                  ].map(item => (
                    <div key={item.label} className="flex items-start gap-3 py-3 border-b border-yoru-border last:border-none">
                      <item.icon size={14} className="text-yoru-blue mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-[10px] text-yoru-text-muted uppercase tracking-wide">{item.label}</p>
                        <p className="text-sm text-white mt-0.5">{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="glass border border-yoru-blue/30 rounded-2xl p-6 text-center">
                  <p className="ja text-yoru-blue text-2xl mb-2">{destination.name_ja}</p>
                  <p className="text-sm text-yoru-text-secondary mb-4">
                    {relatedTours.length} tour{relatedTours.length !== 1 ? 's' : ''} available
                  </p>
                  <Link
                    href={`/tours?destination=${destination.id}`}
                    className="flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-yoru-blue text-yoru-black text-sm font-medium hover:shadow-neon-blue transition-all"
                  >
                    Explore Tours <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Highlight Modal */}
      <HighlightModal
        highlight={selectedHighlight}
        onClose={() => setSelectedHighlight(null)}
      />

      <Footer />
    </>
  )
}

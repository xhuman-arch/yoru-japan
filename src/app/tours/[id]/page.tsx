'use client'

import { use, useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  Clock, Users, Star, MapPin, ChevronRight, Check, X,
  ArrowRight, Share2, Heart, Shield
} from 'lucide-react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Button, RatingStars, TourCardSkeleton } from '@/components/shared'
import { useTour, useReviews } from '@/hooks'
import { formatPrice, formatDate } from '@/lib/utils'

interface DepartureOption {
  id: string
  starts_at: string
  timezone: string
  remaining: number
  price_per_person_cents: number
  currency: string
  can_book: boolean
}

export default function TourDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const { tour, loading } = useTour(id)
  const { reviews }       = useReviews(tour?.id ?? id)
  const [activeImage, setActiveImage]   = useState(0)
  const [activeDay, setActiveDay]       = useState(0)
  const [travelers, setTravelers]       = useState(2)
  const [selectedDate, setSelectedDate] = useState('')
  const [departures, setDepartures] = useState<DepartureOption[]>([])
  const [selectedDeparture, setSelectedDeparture] = useState('')
  const [availabilityLoading, setAvailabilityLoading] = useState(true)
  const [availabilityError, setAvailabilityError] = useState('')

  useEffect(() => {
    if (!tour?.slug) return
    let active = true
    setAvailabilityLoading(true)
    fetch(`/api/availability?tour=${encodeURIComponent(tour.slug)}&travelers=${travelers}`)
      .then(async response => {
        const result = await response.json()
        if (!response.ok) throw new Error(result.error ?? 'Availability unavailable')
        if (!active) return
        setDepartures(result.departures)
        setSelectedDeparture(current => result.departures.some((item: DepartureOption) => item.id === current && item.can_book) ? current : '')
        setAvailabilityError('')
      })
      .catch(error => active && setAvailabilityError(error instanceof Error ? error.message : 'Availability unavailable'))
      .finally(() => active && setAvailabilityLoading(false))
    return () => { active = false }
  }, [tour?.slug, travelers])

  if (loading) return (
    <>
      <Navbar />
      <div className="min-h-screen pt-24 max-w-7xl mx-auto px-6 py-12 grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="aspect-[16/10] shimmer rounded-2xl" />
          <TourCardSkeleton />
        </div>
        <div className="h-96 shimmer rounded-2xl" />
      </div>
    </>
  )

  if (!tour) return (
    <>
      <Navbar />
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-5xl mb-4">⛩️</p>
          <p className="font-display text-2xl text-white">Tour not found</p>
          <Link href="/tours" className="mt-4 inline-block text-yoru-blue">← Back to tours</Link>
        </div>
      </div>
    </>
  )

  const allImages = [tour.cover_image, ...tour.gallery]
  const departure = departures.find(item => item.id === selectedDeparture)
  const liveUnitPrice = departure ? departure.price_per_person_cents / 100 : tour.price_per_person
  const totalPrice = liveUnitPrice * travelers

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-20 pb-24 overflow-x-hidden">

        {/* Breadcrumb */}
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex items-center gap-2 text-xs text-yoru-text-muted">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <ChevronRight size={12} />
          <Link href="/tours" className="hover:text-white transition-colors">Tours</Link>
          <ChevronRight size={12} />
          <span className="text-white truncate">{tour.title}</span>
        </div>

        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8 lg:gap-12 min-w-0">

            {/* ── LEFT: Main content ── */}
            <div className="lg:col-span-2 space-y-12 min-w-0">

              {/* Image gallery */}
              <div className="space-y-3">
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-yoru-charcoal">
                  <Image
                    src={allImages[activeImage]}
                    alt={tour.title}
                    fill
                    quality={90}
                    className="object-contain transition-opacity duration-300"
                    sizes="(max-width: 1200px) 100vw, 800px"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-yoru-black/40 to-transparent" />
                  {tour.is_featured && (
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-medium bg-yoru-blue text-yoru-black">
                      Featured
                    </span>
                  )}
                  <div className="absolute top-4 right-4 flex gap-2">
                    <button className="p-2 rounded-full glass"><Share2 size={14} /></button>
                    <button className="p-2 rounded-full glass"><Heart size={14} /></button>
                  </div>
                </div>
                {allImages.length > 1 && (
                  <div className="flex gap-2 overflow-x-auto pb-1">
                    {allImages.map((img, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveImage(i)}
                        className={`relative flex-shrink-0 w-20 h-14 rounded-lg overflow-hidden transition-all border-2 ${
                          activeImage === i ? 'border-yoru-blue' : 'border-transparent opacity-50 hover:opacity-80'
                        }`}
                      >
                        <Image src={img} alt="" fill className="object-cover" sizes="80px" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Title + meta */}
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <span className="text-xs px-3 py-1 rounded-full glass border border-yoru-border text-yoru-blue capitalize">
                    {tour.category}
                  </span>
                  <span className="text-xs text-yoru-text-muted capitalize">{tour.difficulty}</span>
                </div>
                <h1 className="font-display text-4xl lg:text-5xl text-white mb-4">{tour.title}</h1>
                <div className="flex flex-wrap items-center gap-5 text-sm text-yoru-text-secondary mb-6">
                  <div className="flex items-center gap-1.5">
                    <MapPin size={14} className="text-yoru-blue" />
                    {tour.destination?.name}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock size={14} />
                    {tour.duration_label}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Users size={14} />
                    Max {tour.max_group_size}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <RatingStars rating={tour.rating} size={14} />
                    <span className="text-white font-medium">{tour.rating}</span>
                    <span>({tour.review_count} reviews)</span>
                  </div>
                </div>
                <p className="text-yoru-text-secondary leading-relaxed">{tour.description}</p>
              </div>

              {/* Highlights */}
              {tour.highlights?.length > 0 && (
                <div>
                  <h2 className="font-display text-2xl text-white mb-5">Highlights</h2>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {tour.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-3 p-4 rounded-xl glass border border-yoru-border">
                        <div className="w-5 h-5 rounded-full bg-yoru-blue/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check size={10} className="text-yoru-blue" />
                        </div>
                        <span className="text-sm text-yoru-text-secondary">{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Itinerary */}
              {tour.itinerary?.length > 0 && (
                <div>
                  <h2 className="font-display text-2xl text-white mb-5">Itinerary</h2>
                  <div className="space-y-3">
                    {tour.itinerary.map((day, i) => (
                      <div
                        key={i}
                        className={`rounded-xl border transition-all overflow-hidden ${
                          activeDay === i
                            ? 'border-yoru-blue/40 bg-yoru-card'
                            : 'border-yoru-border bg-yoru-card/50'
                        }`}
                      >
                        <button
                          onClick={() => setActiveDay(activeDay === i ? -1 : i)}
                          className="w-full flex items-center gap-4 p-5 text-left"
                        >
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0 transition-colors ${
                            activeDay === i ? 'bg-yoru-blue text-yoru-black' : 'bg-yoru-muted text-yoru-text-secondary'
                          }`}>
                            {day.day}
                          </div>
                          <div className="flex-1">
                            <p className="font-medium text-white text-sm">{day.title}</p>
                            <p className="text-xs text-yoru-text-muted mt-0.5">{day.activities.length} activities</p>
                          </div>
                          <ChevronRight size={16} className={`text-yoru-text-muted transition-transform ${activeDay === i ? 'rotate-90' : ''}`} />
                        </button>
                        {activeDay === i && (
                          <div className="px-5 pb-5 border-t border-yoru-border">
                            <p className="text-sm text-yoru-text-secondary mt-4 mb-4">{day.description}</p>
                            <ul className="space-y-2">
                              {day.activities.map((act, j) => (
                                <li key={j} className="flex items-center gap-2 text-sm text-yoru-text-secondary">
                                  <div className="w-1.5 h-1.5 rounded-full bg-yoru-blue flex-shrink-0" />
                                  {act}
                                </li>
                              ))}
                            </ul>
                            {day.meals.length > 0 && (
                              <div className="flex gap-2 mt-4">
                                {day.meals.map(m => (
                                  <span key={m} className="px-2.5 py-1 rounded-full text-xs glass border border-yoru-border capitalize text-yoru-text-secondary">
                                    {m} incl.
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Included / Excluded */}
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-medium text-white mb-4 flex items-center gap-2">
                    <Check size={16} className="text-yoru-blue" /> What's included
                  </h3>
                  <ul className="space-y-2">
                    {tour.included.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-yoru-text-secondary">
                        <Check size={12} className="text-yoru-blue mt-1 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-medium text-white mb-4 flex items-center gap-2">
                    <X size={16} className="text-yoru-pink" /> Not included
                  </h3>
                  <ul className="space-y-2">
                    {tour.excluded.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-yoru-text-secondary">
                        <X size={12} className="text-yoru-pink mt-1 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Reviews */}
              {reviews.length > 0 && (
                <div>
                  <h2 className="font-display text-2xl text-white mb-6">
                    Reviews
                    <span className="ml-3 text-base font-body font-normal text-yoru-text-muted">
                      ({reviews.length})
                    </span>
                  </h2>
                  <div className="space-y-4">
                    {reviews.map((r, i) => (
                      <motion.div
                        key={r.id}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.07 }}
                        className="p-5 rounded-xl glass border border-yoru-border"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <p className="font-medium text-white text-sm">{r.user?.full_name ?? 'Anonymous'}</p>
                            <p className="text-xs text-yoru-text-muted mt-0.5">{formatDate(r.created_at)}</p>
                          </div>
                          <RatingStars rating={r.rating} size={13} />
                        </div>
                        <p className="text-sm font-medium text-white mb-1">{r.title}</p>
                        <p className="text-sm text-yoru-text-secondary leading-relaxed">{r.comment}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* ── RIGHT: Booking sidebar ── */}
            <div className="lg:col-span-1 min-w-0">
              <div className="sticky top-24 space-y-4">
                <div className="rounded-2xl glass border border-yoru-border p-6">
                  <div className="flex items-end gap-2 mb-1">
                    {tour.original_price && (
                      <span className="text-sm text-yoru-text-muted line-through">
                        {formatPrice(tour.original_price)}
                      </span>
                    )}
                  </div>
                  <div className="flex items-baseline gap-2 mb-6">
                    <span className="font-display text-4xl text-yoru-blue">
                      {formatPrice(liveUnitPrice, departure?.currency ?? 'USD')}
                    </span>
                    <span className="text-yoru-text-muted text-sm">/ person</span>
                  </div>
                  <p className="text-xs text-yoru-text-muted -mt-4 mb-6">{tour.price_note}</p>

                  {/* Live departure */}
                  <div className="space-y-3 mb-5">
                    <label className="text-xs font-medium text-yoru-text-secondary tracking-wide uppercase">
                      Available departure
                    </label>
                    <select
                      value={selectedDeparture}
                      onChange={event => {
                        const id = event.target.value
                        setSelectedDeparture(id)
                        setSelectedDate(departures.find(item => item.id === id)?.starts_at.slice(0, 10) ?? '')
                      }}
                      disabled={availabilityLoading}
                      className="w-full px-3 py-3 rounded-xl glass border border-yoru-border bg-yoru-card text-white text-sm focus:outline-none focus:border-yoru-blue/50 disabled:opacity-50"
                    >
                      <option value="">{availabilityLoading ? 'Loading departures…' : 'Select a departure'}</option>
                      {departures.map(option => (
                        <option key={option.id} value={option.id} disabled={!option.can_book}>
                          {new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: option.timezone }).format(new Date(option.starts_at))}
                          {` · ${option.remaining} seats · ${formatPrice(option.price_per_person_cents / 100, option.currency)}`}
                        </option>
                      ))}
                    </select>
                    {availabilityError && <p className="text-xs text-yoru-pink">{availabilityError}</p>}
                    {!availabilityLoading && !availabilityError && departures.length === 0 && <p className="text-xs text-yoru-text-muted">No departures are currently on sale.</p>}
                  </div>

                  {/* Travelers */}
                  <div className="space-y-3 mb-6">
                    <label className="text-xs font-medium text-yoru-text-secondary tracking-wide uppercase">
                      Travelers
                    </label>
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => setTravelers(Math.max(1, travelers - 1))}
                        className="w-9 h-9 rounded-full glass border border-yoru-border flex items-center justify-center text-white hover:border-yoru-blue/50 transition-all"
                      >
                        −
                      </button>
                      <span className="text-2xl font-display text-white w-8 text-center">{travelers}</span>
                      <button
                        onClick={() => setTravelers(Math.min(tour.max_group_size, travelers + 1))}
                        className="w-9 h-9 rounded-full glass border border-yoru-border flex items-center justify-center text-white hover:border-yoru-blue/50 transition-all"
                      >
                        +
                      </button>
                      <span className="text-xs text-yoru-text-muted">max {tour.max_group_size}</span>
                    </div>
                  </div>

                  {/* Price summary */}
                  <div className="border-t border-yoru-border pt-4 mb-6 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-yoru-text-secondary">
                        {formatPrice(liveUnitPrice, departure?.currency ?? 'USD')} × {travelers}
                      </span>
                      <span className="text-white">{formatPrice(totalPrice, departure?.currency ?? 'USD')}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-yoru-text-secondary">Taxes & booking fees</span>
                      <span className="text-yoru-cyan">Included</span>
                    </div>
                    <div className="flex justify-between font-medium pt-2 border-t border-yoru-border">
                      <span className="text-white">Total</span>
                      <span className="text-yoru-blue font-display text-lg">
                        {formatPrice(totalPrice, departure?.currency ?? 'USD')}
                      </span>
                    </div>
                  </div>

                  <Link
                    href={selectedDeparture ? `/booking?tour=${tour.id}&departure=${selectedDeparture}&date=${selectedDate}&travelers=${travelers}` : '#'}
                    className="block"
                  >
                    <Button className="w-full" size="lg" disabled={!selectedDeparture}>
                      {selectedDeparture ? 'Continue to booking' : 'Select a departure'} <ArrowRight size={16} />
                    </Button>
                  </Link>

                  <div className="flex items-center justify-center gap-2 mt-4 text-xs text-yoru-text-muted">
                    <Shield size={12} />
                    Free cancellation up to 48 hours before
                  </div>
                </div>

                {/* Meeting point */}
                {tour.meeting_point && (
                  <div className="rounded-xl glass border border-yoru-border p-4">
                    <div className="flex items-start gap-3">
                      <MapPin size={14} className="text-yoru-blue mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-xs font-medium text-white mb-1">Meeting Point</p>
                        <p className="text-xs text-yoru-text-secondary">{tour.meeting_point}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

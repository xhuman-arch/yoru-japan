'use client'

import { Suspense, useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { Search, X } from 'lucide-react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { TourCard, TourCardSkeleton } from '@/components/shared'
import { useTours } from '@/hooks'
import { tourCategories, destinations } from '@/data'
import { cn } from '@/lib/utils'
import { useAuthStore } from '@/store'
import { useFavorites } from '@/hooks'

function ToursPageContent() {
  const router = useRouter()
  const searchParams   = useSearchParams()
  const { user } = useAuthStore()
  const { favorites, toggleFavorite } = useFavorites()
  const [search,       setSearch]       = useState('')
  const [category,     setCategory]     = useState<string | undefined>()
  const [destinationId,setDestinationId]= useState<string | undefined>()
  const [date, setDate] = useState('')
  const [travelers, setTravelers] = useState(1)
  const [maxPrice, setMaxPrice] = useState(3000)
  const [maxDuration, setMaxDuration] = useState(14)
  const [sort, setSort] = useState('recommended')
  const [availableSlugs, setAvailableSlugs] = useState<string[] | null>(null)

  // Read ?destination= and ?category= from URL on mount
  useEffect(() => {
    const dest = searchParams.get('destination')
    const cat  = searchParams.get('category')
    const requestedDate = searchParams.get('date') ?? ''
    const requestedTravelers = Number(searchParams.get('travelers') ?? 1)
    setDestinationId(dest ?? undefined)
    setCategory(cat ?? undefined)
    setDate(requestedDate)
    setTravelers(Math.max(1, Math.min(20, requestedTravelers)))
  }, [searchParams])

  useEffect(() => {
    if (!date) { setAvailableSlugs(null); return }
    fetch(`/api/availability?date=${date}&travelers=${travelers}`)
      .then(response => response.json())
      .then(result => setAvailableSlugs(Array.from(new Set<string>((result.departures ?? []).filter((item: any) => item.can_book).map((item: any) => item.tour_slug)))))
      .catch(() => setAvailableSlugs([]))
  }, [date, travelers])

  const { tours, loading } = useTours({
    category,
    destination_id: destinationId,
    search,
  })

  // Resolve destination name for display
  const activeDestination = destinationId
    ? destinations.find(d => d.id === destinationId)
    : null
  const visibleTours = tours
    .filter(tour => tour.price_per_person <= maxPrice)
    .filter(tour => tour.duration_days <= maxDuration)
    .filter(tour => availableSlugs === null || availableSlugs.includes(tour.slug))
    .sort((a, b) => sort === 'price-low' ? a.price_per_person - b.price_per_person : sort === 'price-high' ? b.price_per_person - a.price_per_person : sort === 'rating' ? b.rating - a.rating : Number(b.is_featured) - Number(a.is_featured))

  function handleFavorite(tourId: string) {
    if (!user) {
      router.push(`/auth/login?redirectTo=${encodeURIComponent(`/tours?${searchParams.toString()}`)}`)
      return
    }
    toggleFavorite(tourId)
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-24">

        {/* Page Header */}
        <div className="relative py-16 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-yoru-charcoal to-yoru-black" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-yoru-blue/5 blur-[100px]" />
          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <p className="text-xs tracking-[0.4em] uppercase text-yoru-blue mb-4">
                {activeDestination ? activeDestination.name_ja : 'Explore'}
              </p>
              <h1 className="font-display text-5xl lg:text-6xl text-white mb-4">
                {activeDestination ? `Tours in ${activeDestination.name}` : 'All Tours'}
              </h1>
              <p className="text-yoru-text-secondary max-w-lg mx-auto">
                {loading ? '…' : `${tours.length} curated experience${tours.length !== 1 ? 's' : ''} across Japan's most extraordinary destinations.`}
              </p>
            </motion.div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          {/* Search bar */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-8">
            <div className="relative flex-1 max-w-md">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-yoru-text-muted" />
              <input
                type="text"
                placeholder="Search tours..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-full glass border border-yoru-border bg-transparent text-white placeholder:text-yoru-text-muted text-sm focus:outline-none focus:border-yoru-blue/50 transition-colors"
              />
              {search && (
                <button onClick={() => setSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-yoru-text-muted hover:text-white">
                  <X size={14} />
                </button>
              )}
            </div>
            <input type="date" value={date} onChange={e=>setDate(e.target.value)} className="px-4 py-3 rounded-full glass border border-yoru-border text-white text-sm [color-scheme:dark]" />
            <select value={travelers} onChange={e=>setTravelers(Number(e.target.value))} className="px-4 py-3 rounded-full glass border border-yoru-border bg-yoru-card text-white text-sm">{Array.from({length:12},(_,i)=>i+1).map(value=><option key={value} value={value}>{value} traveler{value>1?'s':''}</option>)}</select>
            <select value={maxDuration} onChange={e=>setMaxDuration(Number(e.target.value))} className="px-4 py-3 rounded-full glass border border-yoru-border bg-yoru-card text-white text-sm"><option value={14}>Any duration</option><option value={1}>Day tours</option><option value={3}>Up to 3 days</option><option value={7}>Up to 7 days</option></select>
            <select value={sort} onChange={e=>setSort(e.target.value)} className="px-4 py-3 rounded-full glass border border-yoru-border bg-yoru-card text-white text-sm"><option value="recommended">Recommended</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="rating">Top rated</option></select>
          </div>
          <div className="flex items-center gap-4 mb-8"><label className="text-xs text-yoru-text-muted">Maximum price: ${maxPrice}</label><input type="range" min="100" max="3000" step="100" value={maxPrice} onChange={e=>setMaxPrice(Number(e.target.value))} className="w-48 accent-yoru-blue"/></div>

          {/* Active destination filter badge */}
          {activeDestination && (
            <div className="flex items-center gap-3 mb-6">
              <span className="text-sm text-yoru-text-secondary">Filtering by:</span>
              <span className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-yoru-blue/15 border border-yoru-blue/30 text-yoru-blue text-xs font-medium">
                {activeDestination.name}
                <button
                  onClick={() => setDestinationId(undefined)}
                  className="hover:text-white transition-colors"
                >
                  <X size={12} />
                </button>
              </span>
            </div>
          )}

          {/* Category pills */}
          <div className="flex gap-2 flex-wrap mb-10">
            <button
              onClick={() => setCategory(undefined)}
              className={cn(
                'px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all border',
                !category
                  ? 'bg-yoru-blue text-yoru-black border-transparent'
                  : 'glass border-yoru-border text-yoru-text-secondary hover:text-white hover:border-yoru-blue/30'
              )}
            >
              All
            </button>
            {tourCategories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id === category ? undefined : cat.id)}
                className={cn(
                  'px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all border flex items-center gap-1.5',
                  category === cat.id
                    ? 'bg-yoru-blue text-yoru-black border-transparent'
                    : 'glass border-yoru-border text-yoru-text-secondary hover:text-white hover:border-yoru-blue/30'
                )}
              >
                <span>{cat.icon}</span>
                {cat.label}
              </button>
            ))}
          </div>

          {/* Tour grid */}
          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => <TourCardSkeleton key={i} />)}
            </div>
          ) : visibleTours.length === 0 ? (
            <div className="text-center py-24">
              <p className="text-5xl mb-4">⛩️</p>
              <p className="font-display text-2xl text-white mb-2">No tours found</p>
              <p className="text-yoru-text-secondary text-sm">Try adjusting your filters or{' '}
                <button onClick={() => { setCategory(undefined); setDestinationId(undefined); setSearch('') }}
                  className="text-yoru-blue underline">clear all filters</button>
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleTours.map((tour, i) => (
                <TourCard
                  key={tour.id}
                  tour={tour}
                  index={i}
                  onFavorite={handleFavorite}
                  isFavorited={favorites.some(favorite => favorite.tour_id === tour.id)}
                />
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}

export default function ToursPage() {
  return <Suspense fallback={<main className="min-h-screen bg-yoru-black shimmer" />}><ToursPageContent /></Suspense>
}

import { useEffect, useState, useCallback, useRef } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useAuthStore } from '@/store'
import type { Tour, Destination, Booking, Review, Favorite } from '@/types'
import { tours as localTours, destinations as localDestinations } from '@/data'

const supabase = createClient()

// ── Helper: enrich local tour with its destination ────────────
function enrichTour(tour: Tour): Tour {
  const dest = localDestinations.find(d => d.id === tour.destination_id)
  return { ...tour, destination: dest }
}

function applyCatalogPricing(tour: Tour): Tour {
  const catalog = localTours.find(local => local.slug === tour.slug)
  return catalog ? {
    ...tour,
    duration_days: catalog.duration_days,
    duration_label: catalog.duration_label,
    price_per_person: catalog.price_per_person,
    original_price: catalog.original_price,
    price_note: catalog.price_note,
    cover_image: catalog.cover_image,
    gallery: catalog.gallery,
  } : tour
}

// ── useCurrentUser ────────────────────────────────────────────
export function useCurrentUser() {
  const { user, isLoading } = useAuthStore()
  return { user, isLoading }
}

// ── useTours — tries Supabase, falls back to local data ───────
export function useTours(filters?: {
  category?: string
  destination_id?: string
  featured?: boolean
  search?: string
}) {
  const [tours, setTours]     = useState<Tour[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState<string | null>(null)
  const requestIdRef = useRef(0)

  const fetchTours = useCallback(async () => {
    const requestId = ++requestIdRef.current
    setLoading(true)

    try {
      let query = supabase
        .from('tours')
        .select('*, destination:destinations(*)')
        .eq('is_active', true)

      if (filters?.category)       query = query.eq('category', filters.category)
      if (filters?.destination_id) query = query.eq('destination_id', filters.destination_id)
      if (filters?.featured)       query = query.eq('is_featured', true)
      if (filters?.search) {
        query = query.or(
          `title.ilike.%${filters.search}%,short_description.ilike.%${filters.search}%`
        )
      }

      const { data, error: sbError } = await query.order('created_at', { ascending: false })

      // If Supabase returns data → use it
      if (!sbError && data && data.length > 0) {
        if (requestId !== requestIdRef.current) return
        setTours((data as unknown as Tour[]).map(applyCatalogPricing))
        setLoading(false)
        return
      }
    } catch (_) {
      // Network error → fall through to local data
    }

    // ── Fallback: filter local data ─────────────────────────────
    let filtered = localTours.filter(t => t.is_active)

    if (filters?.category)       filtered = filtered.filter(t => t.category === filters.category)
    if (filters?.destination_id) filtered = filtered.filter(t => t.destination_id === filters.destination_id)
    if (filters?.featured)       filtered = filtered.filter(t => t.is_featured)
    if (filters?.search) {
      const q = filters.search.toLowerCase()
      filtered = filtered.filter(t =>
        t.title.toLowerCase().includes(q) ||
        t.short_description.toLowerCase().includes(q)
      )
    }

    if (requestId !== requestIdRef.current) return
    setTours(filtered.map(enrichTour))
    setError(null)
    setLoading(false)
  }, [filters?.category, filters?.destination_id, filters?.featured, filters?.search])

  useEffect(() => { fetchTours() }, [fetchTours])

  return { tours, loading, error, refetch: fetchTours }
}

// ── useTour — single tour by slug, fallback to local ─────────
export function useTour(slug: string) {
  const initialTour = localTours.find(t => t.slug === slug)
  const [tour, setTour]       = useState<Tour | null>(() => initialTour ? enrichTour(initialTour) : null)
  const [loading, setLoading] = useState(() => !initialTour)
  const [error, setError]     = useState<string | null>(null)

  useEffect(() => {
    async function fetch() {
      // Local-first: known tours render immediately. Supabase refreshes text/data
      // in the background while local image paths stay fast and reliable.
      try {
        const { data, error: sbError } = await supabase
          .from('tours')
          .select('*, destination:destinations(*)')
          .eq('slug', slug)
          .single()

        if (!sbError && data) {
          const remote = data as unknown as Tour
          const local = localTours.find(t => t.slug === slug)
          setTour(local ? applyCatalogPricing(remote) : remote)
          setLoading(false)
          return
        }
      } catch (_) {}

      // Fallback for an unavailable backend.
      const local = localTours.find(t => t.slug === slug)
      if (local) {
        setTour(enrichTour(local))
      } else {
        setError('Tour not found')
      }
      setLoading(false)
    }
    fetch()
  }, [slug])

  return { tour, loading, error }
}

// ── useDestinations — tries Supabase, fallback to local ───────
export function useDestinations(featured?: boolean) {
  const [destinations, setDestinations] = useState<Destination[]>([])
  const [loading, setLoading]           = useState(true)

  useEffect(() => {
    async function fetch() {
      try {
        let query = supabase.from('destinations').select('*')
        if (featured) query = query.eq('is_featured', true)
        const { data, error } = await query.order('name')

        if (!error && data && data.length > 0) {
          setDestinations(data as unknown as Destination[])
          setLoading(false)
          return
        }
      } catch (_) {}

      // Fallback
      const local = featured
        ? localDestinations.filter(d => d.is_featured)
        : localDestinations
      setDestinations([...local].sort((a, b) => a.name.localeCompare(b.name)))
      setLoading(false)
    }
    fetch()
  }, [featured])

  return { destinations, loading }
}

// ── useUserBookings ───────────────────────────────────────────
export function useUserBookings() {
  const { user } = useAuthStore()
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading]   = useState(true)

  useEffect(() => {
    if (!user) { setLoading(false); return }
    const userId = user.id
    async function fetch() {
      const { data } = await supabase
        .from('bookings')
        .select('*, tour:tours(*, destination:destinations(*)), departure:departures(id, starts_at, timezone, status)')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
      setBookings(((data as unknown as Booking[]) ?? []).map(booking => {
        if (booking.tour) return booking
        const local = localTours.find(tour => tour.slug === booking.tour_slug)
        return local ? { ...booking, tour: enrichTour(local) } : booking
      }))
      setLoading(false)
    }
    fetch()
  }, [user])

  return { bookings, loading }
}

// ── useFavorites ──────────────────────────────────────────────
export function useFavorites() {
  const { user } = useAuthStore()
  const [favorites, setFavorites] = useState<Favorite[]>([])
  const [loading, setLoading]     = useState(true)

  const toggleFavorite = useCallback(async (tourId?: string, destinationId?: string) => {
    if (!user) return
    const existing = favorites.find(
      f => (tourId && f.tour_id === tourId) || (destinationId && f.destination_id === destinationId)
    )
    if (existing) {
      await supabase.from('favorites').delete().eq('id', existing.id)
      setFavorites(prev => prev.filter(f => f.id !== existing.id))
    } else {
      const { data } = await supabase
        .from('favorites')
        .insert({ user_id: user.id, tour_id: tourId, destination_id: destinationId })
        .select()
        .single()
      if (data) setFavorites(prev => [...prev, data as Favorite])
    }
  }, [user, favorites])

  useEffect(() => {
    if (!user) { setLoading(false); return }
    const userId = user.id
    async function fetch() {
      const { data } = await supabase
        .from('favorites')
        .select('*, tour:tours(*), destination:destinations(*)')
        .eq('user_id', userId)
      setFavorites((data as unknown as Favorite[]) ?? [])
      setLoading(false)
    }
    fetch()
  }, [user])

  return { favorites, loading, toggleFavorite }
}

// ── useReviews ────────────────────────────────────────────────
export function useReviews(tourId: string) {
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetch() {
      const { data } = await supabase
        .from('reviews')
        .select('*, user:users(full_name, avatar_url)')
        .eq('tour_id', tourId)
        .order('created_at', { ascending: false })
      setReviews((data as unknown as Review[]) ?? [])
      setLoading(false)
    }
    fetch()
  }, [tourId])

  return { reviews, loading }
}

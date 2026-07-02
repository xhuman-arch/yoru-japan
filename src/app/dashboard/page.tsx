'use client'

import { Suspense, useState, useEffect } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { Calendar, Heart, User, Package, ArrowRight, MapPin, X, Users, CreditCard, Check } from 'lucide-react'
import { toast } from 'sonner'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Button } from '@/components/shared'
import { useAuthStore } from '@/store'
import { useUserBookings, useFavorites } from '@/hooks'
import { formatPrice, formatDate } from '@/lib/utils'
import { cn } from '@/lib/utils'
import type { Booking } from '@/types'

const TABS = [
  { id: 'bookings',  label: 'My Bookings',  icon: Package },
  { id: 'favorites', label: 'Favorites',    icon: Heart },
  { id: 'profile',   label: 'Profile',      icon: User },
]

const STATUS_STYLES: Record<string, string> = {
  confirmed: 'text-green-400 bg-green-400/10 border-green-400/20',
  pending:   'text-amber-400 bg-amber-400/10 border-amber-400/20',
  cancelled: 'text-yoru-pink bg-yoru-pink/10 border-yoru-pink/20',
  completed: 'text-yoru-blue bg-yoru-blue/10 border-yoru-blue/20',
}

function DashboardPageContent() {
  const searchParams              = useSearchParams()
  const requestedTab              = searchParams.get('tab')
  const [activeTab, setActiveTab] = useState(
    TABS.some(tab => tab.id === requestedTab) ? requestedTab! : 'bookings'
  )
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null)
  const { user }                  = useAuthStore()
  const { bookings, loading: bLoading } = useUserBookings()
  const { favorites, loading: fLoading, toggleFavorite } = useFavorites()

  // Show welcome toast after email confirmation redirect
  useEffect(() => {
    if (searchParams.get('welcome') === 'true') {
      toast.success('Email confirmed! Welcome to Yoru Japan 🎉', { duration: 5000 })
      const url = new URL(window.location.href)
      url.searchParams.delete('welcome')
      window.history.replaceState({}, '', url.toString())
    }
  }, [searchParams])

  function selectTab(tab: string) {
    setActiveTab(tab)
    const url = new URL(window.location.href)
    url.searchParams.set('tab', tab)
    window.history.replaceState({}, '', url)
  }

  if (!user) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <p className="text-yoru-text-muted text-sm mb-4">Sign in to view your dashboard.</p>
        <Link href="/auth/login" className="text-yoru-blue hover:text-yoru-cyan transition-colors text-sm">Sign in →</Link>
      </div>
    </div>
  )

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-24 bg-yoru-black">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">

          {/* Header */}
          <div className="mb-10 flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-yoru-blue to-yoru-purple flex items-center justify-center text-yoru-black font-medium text-lg flex-shrink-0">
              {user.full_name.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="text-xs text-yoru-text-muted uppercase tracking-widest mb-0.5">Welcome back</p>
              <h1 className="font-display text-3xl text-white">{user.full_name}</h1>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-10">
            {[
              { label: 'Bookings',  value: bookings.length },
              { label: 'Favorites', value: favorites.length },
              { label: 'Countries', value: 1 },
            ].map(s => (
              <div key={s.label} className="glass border border-yoru-border rounded-xl p-4 text-center">
                <p className="font-display text-3xl text-white">{s.value}</p>
                <p className="text-xs text-yoru-text-muted mt-1">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mb-8 border-b border-yoru-border">
            {TABS.map(tab => {
              const Icon = tab.icon
              return (
                <button key={tab.id} onClick={() => selectTab(tab.id)}
                  className={cn('flex items-center gap-2 px-4 py-3 text-sm font-medium transition-all border-b-2 -mb-px',
                    activeTab === tab.id ? 'text-yoru-blue border-yoru-blue' : 'text-yoru-text-secondary border-transparent hover:text-white'
                  )}>
                  <Icon size={14} />{tab.label}
                </button>
              )
            })}
          </div>

          {/* BOOKINGS */}
          {activeTab === 'bookings' && (
            <div className="space-y-4">
              {bLoading ? (
                Array.from({ length: 3 }).map((_, i) => <div key={i} className="h-28 shimmer rounded-xl" />)
              ) : bookings.length === 0 ? (
                <div className="text-center py-20">
                  <p className="text-4xl mb-4">🗾</p>
                  <p className="font-display text-2xl text-white mb-2">No bookings yet</p>
                  <p className="text-yoru-text-secondary text-sm mb-6">Your Japan adventure awaits</p>
                  <Link href="/tours"><Button>Browse Tours <ArrowRight size={14} /></Button></Link>
                </div>
              ) : bookings.map((booking, i) => (
                <motion.div key={booking.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
                  className="glass border border-yoru-border rounded-xl p-5 flex flex-col sm:flex-row gap-4">
                  {booking.tour?.cover_image && (
                    <div className="w-full sm:w-24 h-20 rounded-lg overflow-hidden flex-shrink-0">
                      <img src={booking.tour.cover_image} alt="" className="object-cover w-full h-full" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                      <p className="font-medium text-white truncate">{booking.tour?.title}</p>
                      <span className={cn('px-2.5 py-0.5 rounded-full text-xs border capitalize', STATUS_STYLES[booking.status] ?? 'text-white')}>{booking.status}</span>
                    </div>
                    <div className="flex flex-wrap gap-3 text-xs text-yoru-text-secondary mt-2">
                      <span className="flex items-center gap-1"><MapPin size={10} />{booking.tour?.destination?.name}</span>
                      <span className="flex items-center gap-1"><Calendar size={10} />{formatDate(booking.travel_date)}</span>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3 mt-3">
                      <span className="font-mono text-xs text-yoru-blue">{booking.booking_reference}</span>
                      <div className="flex items-center gap-4">
                        <button onClick={() => setSelectedBooking(booking)} className="text-xs text-white hover:text-yoru-blue transition-colors">View details</button>
                        <span className="font-display text-yoru-blue">{formatPrice(booking.total_price)}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* FAVORITES */}
          {activeTab === 'favorites' && (
            <div>
              {fLoading ? (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {Array.from({ length: 3 }).map((_, i) => <div key={i} className="aspect-[3/2] shimmer rounded-xl" />)}
                </div>
              ) : favorites.length === 0 ? (
                <div className="text-center py-20">
                  <p className="text-4xl mb-4">🤍</p>
                  <p className="font-display text-2xl text-white mb-2">No favorites yet</p>
                  <Link href="/tours"><Button>Explore Tours <ArrowRight size={14} /></Button></Link>
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {favorites.map((fav, i) => {
                    const item = fav.tour ?? fav.destination
                    if (!item) return null
                    return (
                      <motion.div key={fav.id} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.06 }}
                        className="glass border border-yoru-border rounded-xl overflow-hidden group">
                        <div className="relative aspect-[3/2]">
                          <img src={item.cover_image} alt="" className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" />
                          <div className="absolute inset-0 bg-gradient-to-t from-yoru-black/80 to-transparent" />
                          <button onClick={() => toggleFavorite(fav.tour_id ?? undefined, fav.destination_id ?? undefined)}
                            className="absolute top-3 right-3 p-2 rounded-full glass text-yoru-pink">
                            <Heart size={14} className="fill-yoru-pink" />
                          </button>
                        </div>
                        <div className="p-4">
                          <p className="font-medium text-white text-sm">{(item as any).title ?? (item as any).name}</p>
                          {(item as any).price_per_person && (
                            <p className="text-yoru-blue text-sm mt-1">{formatPrice((item as any).price_per_person)}<span className="text-xs text-yoru-text-muted"> / person</span></p>
                          )}
                        </div>
                      </motion.div>
                    )
                  })}
                </div>
              )}
            </div>
          )}

          {/* PROFILE */}
          {activeTab === 'profile' && (
            <div className="max-w-lg">
              <div className="glass border border-yoru-border rounded-2xl p-6 space-y-5">
                {[
                  { label: 'Full Name',   value: user.full_name },
                  { label: 'Email',       value: user.email },
                  { label: 'Phone',       value: user.phone ?? '—' },
                  { label: 'Nationality', value: user.nationality ?? '—' },
                ].map(field => (
                  <div key={field.label} className="flex items-center justify-between py-3 border-b border-yoru-border last:border-none">
                    <div>
                      <p className="text-xs text-yoru-text-muted uppercase tracking-wide">{field.label}</p>
                      <p className="text-sm text-white mt-0.5">{field.value}</p>
                    </div>
                    <Button variant="ghost" size="sm">Edit</Button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <AnimatePresence>
            {selectedBooking && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
                onClick={() => setSelectedBooking(null)}>
                <motion.div initial={{ opacity: 0, y: 20, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.97 }}
                  className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-yoru-charcoal border border-yoru-border p-6 lg:p-8"
                  onClick={event => event.stopPropagation()}>
                  <button onClick={() => setSelectedBooking(null)} aria-label="Close booking details" className="absolute top-5 right-5 p-2 rounded-full glass text-yoru-text-secondary hover:text-white"><X size={18}/></button>
                  <p className="text-xs uppercase tracking-widest text-yoru-blue mb-2">Booking details</p>
                  <h2 className="font-display text-3xl text-white pr-12">{selectedBooking.tour?.title ?? selectedBooking.tour_slug}</h2>
                  <p className="font-mono text-xs text-yoru-text-muted mt-2">{selectedBooking.booking_reference}</p>
                  <div className="grid sm:grid-cols-2 gap-3 mt-7">
                    <div className="rounded-xl glass border border-yoru-border p-4 flex gap-3"><Calendar size={16} className="text-yoru-blue mt-0.5"/><div><p className="text-xs text-yoru-text-muted">Date & start time</p><p className="text-sm text-white mt-1">{selectedBooking.departure ? new Intl.DateTimeFormat('en-US',{dateStyle:'long',timeStyle:'short',timeZone:selectedBooking.departure.timezone}).format(new Date(selectedBooking.departure.starts_at)) : formatDate(selectedBooking.travel_date)}</p><p className="text-[11px] text-yoru-text-muted mt-1">Japan local time</p></div></div>
                    <div className="rounded-xl glass border border-yoru-border p-4 flex gap-3"><MapPin size={16} className="text-yoru-blue mt-0.5"/><div><p className="text-xs text-yoru-text-muted">Meeting point</p><p className="text-sm text-white mt-1">{selectedBooking.tour?.meeting_point ?? 'Provided before departure'}</p></div></div>
                    <div className="rounded-xl glass border border-yoru-border p-4 flex gap-3"><Users size={16} className="text-yoru-blue mt-0.5"/><div><p className="text-xs text-yoru-text-muted">Travelers</p><p className="text-sm text-white mt-1">{selectedBooking.traveler_count} traveler{selectedBooking.traveler_count === 1 ? '' : 's'}</p></div></div>
                    <div className="rounded-xl glass border border-yoru-border p-4 flex gap-3"><CreditCard size={16} className="text-yoru-blue mt-0.5"/><div><p className="text-xs text-yoru-text-muted">Payment</p><p className="text-sm text-white mt-1 capitalize">{selectedBooking.payment_status} · {formatPrice(selectedBooking.total_price)}</p></div></div>
                  </div>
                  {selectedBooking.tour?.included?.length ? <div className="mt-7"><h3 className="font-display text-xl text-white mb-3">Included</h3><div className="grid sm:grid-cols-2 gap-2">{selectedBooking.tour.included.slice(0,6).map(item=><div key={item} className="flex gap-2 text-sm text-yoru-text-secondary"><Check size={13} className="text-yoru-blue mt-1 flex-shrink-0"/>{item}</div>)}</div></div> : null}
                  {selectedBooking.special_requests && <div className="mt-7 p-4 rounded-xl bg-yoru-card border border-yoru-border"><p className="text-xs text-yoru-text-muted mb-1">Special requests</p><p className="text-sm text-white">{selectedBooking.special_requests}</p></div>}
                  <Link href={`/booking/voucher/${selectedBooking.booking_reference}`} className="mt-7 inline-flex px-5 py-3 rounded-full bg-yoru-blue text-yoru-black text-sm font-medium">Open printable voucher</Link>
                  <p className="mt-7 text-xs text-yoru-text-muted">Arrive 10–15 minutes before the stated start time. Pickup is only included when explicitly listed in your tour inclusions.</p>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
      <Footer />
    </>
  )
}

export default function DashboardPage() {
  return <Suspense fallback={<main className="min-h-screen bg-yoru-black shimmer" />}><DashboardPageContent /></Suspense>
}

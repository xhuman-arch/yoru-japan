'use client'

import { Suspense, useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { AlertCircle, ArrowLeft, Lock } from 'lucide-react'
import { Navbar } from '@/components/layout/Navbar'
import { Button } from '@/components/shared'
import { tours } from '@/data'
import { formatPrice } from '@/lib/utils'
import { IS_DEMO } from '@/lib/demo'

interface TravelerDraft { full_name: string; nationality: string; date_of_birth: string }
interface DepartureSummary { id: string; starts_at: string; timezone: string; remaining: number; price_per_person_cents: number; currency: string; can_book: boolean }

function BookingContent() {
  const params = useSearchParams()
  const tour = tours.find(item => item.id === params.get('tour'))
  const departureId = params.get('departure') ?? ''
  const requestedCount = Math.min(tour?.max_group_size ?? 1, Math.max(1, Number(params.get('travelers') ?? 1)))
  const [departure, setDeparture] = useState<DepartureSummary | null>(null)
  const [contact, setContact] = useState({ name: '', email: '', phone: '', requests: '' })
  const [travelers, setTravelers] = useState<TravelerDraft[]>(() => Array.from({ length: requestedCount }, () => ({ full_name: '', nationality: '', date_of_birth: '' })))
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  async function copyTestCard() {
    await navigator.clipboard.writeText('4242424242424242')
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  useEffect(() => {
    if (!tour || !departureId) return
    fetch(`/api/availability?tour=${encodeURIComponent(tour.slug)}&travelers=${travelers.length}`)
      .then(response => response.json())
      .then(result => setDeparture(result.departures?.find((item: DepartureSummary) => item.id === departureId) ?? null))
      .catch(() => setError('Could not verify this departure.'))
  }, [departureId, tour, travelers.length])

  function updateTraveler(index: number, field: keyof TravelerDraft, value: string) {
    setTravelers(current => current.map((traveler, i) => i === index ? { ...traveler, [field]: value } : traveler))
  }

  async function checkout(event: React.FormEvent) {
    event.preventDefault()
    if (!departure?.can_book) { setError('This departure is no longer available.'); return }
    if (contact.phone.replace(/\D/g, '').length < 6) { setError('Enter a valid phone number with at least 6 digits.'); return }
    if (travelers.some(traveler => traveler.full_name.trim().length < 2 || traveler.nationality.trim().length < 2 || !traveler.date_of_birth)) { setError('Complete the full name, nationality, and date of birth for every traveler.'); return }
    setLoading(true); setError('')
    try {
      const response = await fetch('/api/bookings/checkout', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ departure_id: departure.id, contact_name: contact.name, contact_email: contact.email, contact_phone: contact.phone, special_requests: contact.requests, travelers }),
      })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error ?? 'Checkout failed')
      window.location.assign(result.checkout_url)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Checkout failed')
      setLoading(false)
    }
  }

  if (!tour || !departureId) return <main className="min-h-screen flex items-center justify-center"><div className="text-center"><p className="text-white mb-4">Select a departure before booking.</p><Link href="/tours" className="text-yoru-blue">Browse tours</Link></div></main>

  return (
    <><Navbar /><main className="min-h-screen pt-24 pb-20 bg-yoru-black"><form onSubmit={checkout} className="max-w-5xl mx-auto px-6 grid lg:grid-cols-[1fr_340px] gap-8">
      <div className="space-y-6">
        <Link href={`/tours/${tour.slug}`} className="inline-flex items-center gap-2 text-sm text-yoru-text-secondary hover:text-white"><ArrowLeft size={14}/> Back to tour</Link>
        <div><h1 className="font-display text-4xl text-white">Traveler details</h1><p className="text-sm text-yoru-text-secondary mt-2">Enter details exactly as they should appear on the booking.</p></div>
        {error && <div role="alert" className="flex gap-2 p-4 rounded-xl bg-yoru-pink/10 border border-yoru-pink/20 text-yoru-pink text-sm"><AlertCircle size={16}/>{error}</div>}
        <section className="glass border border-yoru-border rounded-2xl p-6 grid sm:grid-cols-2 gap-4">
          <h2 className="sm:col-span-2 font-display text-2xl text-white">Contact</h2>
          <input required placeholder="Full name" value={contact.name} onChange={e=>setContact({...contact,name:e.target.value})} className="px-4 py-3 rounded-xl bg-yoru-card border border-yoru-border text-white"/>
          <input required type="email" placeholder="Email" value={contact.email} onChange={e=>setContact({...contact,email:e.target.value})} className="px-4 py-3 rounded-xl bg-yoru-card border border-yoru-border text-white"/>
          <input required type="tel" minLength={6} placeholder="Phone number (min. 6 digits)" value={contact.phone} onChange={e=>setContact({...contact,phone:e.target.value})} className="px-4 py-3 rounded-xl bg-yoru-card border border-yoru-border text-white sm:col-span-2"/>
          <textarea placeholder="Special requests (optional)" value={contact.requests} onChange={e=>setContact({...contact,requests:e.target.value})} className="px-4 py-3 rounded-xl bg-yoru-card border border-yoru-border text-white sm:col-span-2" rows={3}/>
        </section>
        {travelers.map((traveler,index)=><section key={index} className="glass border border-yoru-border rounded-2xl p-6 grid sm:grid-cols-2 gap-4"><h2 className="sm:col-span-2 font-display text-xl text-white">Traveler {index+1}</h2><input required placeholder="Full name" value={traveler.full_name} onChange={e=>updateTraveler(index,'full_name',e.target.value)} className="px-4 py-3 rounded-xl bg-yoru-card border border-yoru-border text-white"/><input required placeholder="Nationality" value={traveler.nationality} onChange={e=>updateTraveler(index,'nationality',e.target.value)} className="px-4 py-3 rounded-xl bg-yoru-card border border-yoru-border text-white"/><label className="sm:col-span-2 text-xs text-yoru-text-muted">Date of birth<input required type="date" value={traveler.date_of_birth} onChange={e=>updateTraveler(index,'date_of_birth',e.target.value)} className="mt-2 block w-full px-4 py-3 rounded-xl bg-yoru-card border border-yoru-border text-white [color-scheme:dark]"/></label></section>)}
      </div>
      <aside className="lg:sticky lg:top-24 h-fit glass border border-yoru-border rounded-2xl p-5"><div className="relative h-36 rounded-xl overflow-hidden mb-4"><Image src={tour.cover_image} alt={tour.title} fill className="object-cover"/></div><h2 className="font-display text-xl text-white">{tour.title}</h2>{departure&&<><p className="text-sm text-yoru-text-secondary mt-2">{new Intl.DateTimeFormat('en-US',{dateStyle:'medium',timeStyle:'short',timeZone:departure.timezone}).format(new Date(departure.starts_at))}</p><div className="flex justify-between mt-5 pt-5 border-t border-yoru-border"><span className="text-yoru-text-secondary">{travelers.length} traveler{travelers.length>1?'s':''}</span><strong className="text-yoru-blue">{formatPrice(departure.price_per_person_cents*travelers.length/100,departure.currency)}</strong></div></>}{IS_DEMO&&<div className="mt-5 rounded-xl border border-amber-400/25 bg-amber-400/10 p-4"><div className="flex items-center justify-between gap-2"><span className="text-[10px] font-bold uppercase tracking-wider text-amber-300">Demo · Stripe Test Mode</span><span className="text-[10px] text-amber-200">No real charge</span></div><p className="text-xs text-yoru-text-secondary mt-3">Use this test card:</p><button type="button" onClick={copyTestCard} className="mt-2 w-full flex justify-between rounded-lg bg-yoru-black/50 px-3 py-2 font-mono text-sm text-white"><span>4242 4242 4242 4242</span><span className="font-body text-xs text-yoru-blue">{copied?'Copied':'Copy'}</span></button><div className="grid grid-cols-3 gap-2 mt-2 text-[11px] text-yoru-text-muted"><span>12/30</span><span>CVC 123</span><span>ZIP any</span></div></div>}<Button type="submit" loading={loading} disabled={!departure?.can_book} className="w-full mt-6" size="lg">Continue to Stripe</Button><p className="mt-3 flex items-center justify-center gap-2 text-xs text-yoru-text-muted"><Lock size={12}/>{IS_DEMO?'Stripe-hosted test checkout':'Secure checkout hosted by Stripe'}</p></aside>
    </form></main></>
  )
}

export default function BookingPage(){return <Suspense fallback={<main className="min-h-screen shimmer"/>}><BookingContent/></Suspense>}

'use client'

import { use, useEffect, useState } from 'react'
import Link from 'next/link'
import { Printer } from 'lucide-react'
import { formatPrice } from '@/lib/utils'

export default function VoucherPage({ params }: { params: Promise<{ reference: string }> }) {
  const { reference } = use(params)
  const [booking, setBooking] = useState<any>(null)
  const [error, setError] = useState('')
  useEffect(() => { fetch(`/api/bookings/${encodeURIComponent(reference)}`).then(async response => { const result=await response.json(); if(!response.ok) throw new Error(result.error); setBooking(result.booking) }).catch(err=>setError(err.message)) }, [reference])
  if(error)return <main className="min-h-screen flex items-center justify-center"><p className="text-yoru-pink">{error}</p></main>
  if(!booking)return <main className="min-h-screen shimmer"/>
  const departure=Array.isArray(booking.departure)?booking.departure[0]:booking.departure
  return <main className="min-h-screen bg-white text-slate-900 p-6 print:p-0"><div className="max-w-3xl mx-auto"><div className="flex justify-between mb-6 print:hidden"><Link href="/dashboard?tab=bookings">← Dashboard</Link><button onClick={()=>window.print()} className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 text-white"><Printer size={15}/>Print voucher</button></div><article className="border border-slate-300 rounded-2xl p-8 print:border-0"><header className="flex justify-between gap-6 border-b pb-6"><div><p className="tracking-[.35em] text-xs">YORU JAPAN</p><h1 className="text-3xl font-serif mt-2">Booking voucher</h1></div><div className="text-right"><p className="text-xs text-slate-500">REFERENCE</p><p className="font-mono font-bold">{booking.booking_reference}</p><p className="text-sm text-green-700 capitalize mt-1">{booking.status}</p></div></header><section className="grid sm:grid-cols-2 gap-6 py-6 border-b"><div><p className="text-xs text-slate-500">TOUR</p><p className="font-semibold mt-1">{booking.tour?.title}</p></div><div><p className="text-xs text-slate-500">DATE & START TIME</p><p className="font-semibold mt-1">{departure?new Intl.DateTimeFormat('en-US',{dateStyle:'long',timeStyle:'short',timeZone:departure.timezone}).format(new Date(departure.starts_at)):booking.travel_date}</p><p className="text-xs text-slate-500">Japan local time</p></div><div><p className="text-xs text-slate-500">MEETING POINT</p><p className="font-semibold mt-1">{booking.tour?.meeting_point??'Provided before departure'}</p></div><div><p className="text-xs text-slate-500">TRAVELERS</p><p className="font-semibold mt-1">{booking.traveler_count}</p></div><div><p className="text-xs text-slate-500">PAYMENT</p><p className="font-semibold mt-1 capitalize">{booking.payment_status} · {formatPrice(booking.total_price_cents/100,booking.currency)}</p></div></section><section className="pt-6"><h2 className="font-serif text-xl">Before you go</h2><ul className="list-disc pl-5 mt-3 text-sm space-y-2"><li>Arrive 10–15 minutes before the start time.</li><li>Bring this voucher and a valid photo ID.</li><li>Pickup is included only when stated in the tour inclusions.</li></ul></section></article></div></main>
}

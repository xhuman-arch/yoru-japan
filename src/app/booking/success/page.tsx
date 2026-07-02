'use client'

import { Suspense, useEffect, useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { CheckCircle, Clock } from 'lucide-react'
import { Navbar } from '@/components/layout/Navbar'
import { formatPrice } from '@/lib/utils'

interface ConfirmedBooking { booking_reference:string; status:string; payment_status:string; tour_slug:string; travel_date:string; traveler_count:number; total_price_cents:number; currency:string }

function SuccessContent(){
  const params=useSearchParams(); const sessionId=params.get('session_id');
  const [booking,setBooking]=useState<ConfirmedBooking|null>(null); const [error,setError]=useState('');
  useEffect(()=>{if(!sessionId){setError('Missing checkout session.');return} let attempts=0; const check=()=>fetch(`/api/bookings/status?session_id=${encodeURIComponent(sessionId)}`).then(r=>r.json().then(j=>({ok:r.ok,j}))).then(({ok,j})=>{if(!ok)throw new Error(j.error);setBooking(j.booking);if(j.booking.payment_status!=='paid'&&attempts++<8)setTimeout(check,1500)}).catch(e=>setError(e instanceof Error?e.message:'Could not load booking'));check()},[sessionId])
  return <><Navbar/><main className="min-h-screen flex items-center justify-center px-6 pt-20"><div className="max-w-md w-full text-center">{error?<><h1 className="font-display text-3xl text-white mb-3">Booking status unavailable</h1><p className="text-yoru-pink mb-6">{error}</p></>:booking?.payment_status==='paid'?<><CheckCircle size={64} className="text-yoru-blue mx-auto mb-6"/><h1 className="font-display text-4xl text-white mb-3">Booking confirmed</h1><p className="text-yoru-text-secondary mb-6">Payment received. Your booking is now confirmed.</p><div className="glass border border-yoru-border rounded-2xl p-6 text-left space-y-3"><div className="flex justify-between"><span className="text-yoru-text-muted">Reference</span><strong className="text-yoru-blue font-mono">{booking.booking_reference}</strong></div><div className="flex justify-between"><span className="text-yoru-text-muted">Travel date</span><span className="text-white">{booking.travel_date}</span></div><div className="flex justify-between"><span className="text-yoru-text-muted">Total paid</span><span className="text-white">{formatPrice(booking.total_price_cents/100,booking.currency)}</span></div></div></>:<><Clock size={56} className="text-yoru-blue mx-auto mb-6 animate-pulse"/><h1 className="font-display text-3xl text-white mb-3">Confirming payment</h1><p className="text-yoru-text-secondary">Stripe is finalizing your payment. This page updates automatically.</p></>}<Link href="/dashboard?tab=bookings" className="inline-block mt-8 text-yoru-blue">View my bookings</Link></div></main></>
}
export default function BookingSuccessPage(){return <Suspense fallback={<main className="min-h-screen shimmer"/>}><SuccessContent/></Suspense>}

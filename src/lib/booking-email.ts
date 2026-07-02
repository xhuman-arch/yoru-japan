import 'server-only'
import { tours } from '@/data'

interface BookingEmailData {
  booking_reference: string
  contact_name: string
  contact_email: string
  tour_slug: string
  travel_date: string
  traveler_count: number
  total_price_cents: number
  currency: string
}

export async function sendBookingConfirmation(booking: BookingEmailData) {
  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.RESEND_FROM_EMAIL
  if (!apiKey || !from) return { skipped: true }
  const tour = tours.find(item => item.slug === booking.tour_slug)
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from,
      to: [booking.contact_email],
      subject: `Booking confirmed · ${booking.booking_reference}`,
      html: `<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;color:#15151f">
        <h1>Your Japan journey is confirmed</h1>
        <p>Hello ${escapeHtml(booking.contact_name)},</p>
        <p>We received your payment and confirmed your booking.</p>
        <div style="padding:20px;background:#f4f7f9;border-radius:12px">
          <p><strong>Reference:</strong> ${booking.booking_reference}</p>
          <p><strong>Tour:</strong> ${escapeHtml(tour?.title ?? booking.tour_slug)}</p>
          <p><strong>Date:</strong> ${booking.travel_date}</p>
          <p><strong>Travelers:</strong> ${booking.traveler_count}</p>
          <p><strong>Paid:</strong> ${new Intl.NumberFormat('en-US',{style:'currency',currency:booking.currency}).format(booking.total_price_cents/100)}</p>
        </div>
        <p><a href="${appUrl}/dashboard?tab=bookings">Open booking details</a></p>
      </div>`,
    }),
  })
  if (!response.ok) throw new Error(`Resend failed with HTTP ${response.status}`)
  return response.json()
}

function escapeHtml(value: string) {
  return value.replace(/[&<>'"]/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[character]!))
}

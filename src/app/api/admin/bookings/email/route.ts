import { NextResponse } from 'next/server'
import { requireWritableAdminApi } from '@/lib/admin-auth'
import { writeAdminAuditLog } from '@/lib/admin-audit'

function escapeHtml(value: string) {
  return value.replace(/[&<>'"]/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[character]!))
}

export async function POST(request: Request) {
  const auth = await requireWritableAdminApi()
  if ('error' in auth) return auth.error

  const { bookingId, subject, message } = await request.json()
  if (!bookingId || !subject || !message) {
    return NextResponse.json({ error: 'Missing booking, subject, or message' }, { status: 400 })
  }

  const { data: booking, error } = await auth.admin
    .from('bookings')
    .select('id,booking_reference,contact_name,contact_email,user:users(email,full_name)')
    .eq('id', bookingId)
    .single()

  if (error || !booking) return NextResponse.json({ error: error?.message ?? 'Booking not found' }, { status: 404 })

  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.RESEND_FROM_EMAIL
  if (!apiKey || !from) return NextResponse.json({ error: 'Resend is not configured' }, { status: 503 })

  const user = Array.isArray(booking.user) ? booking.user[0] : booking.user
  const to = booking.contact_email ?? user?.email
  if (!to) return NextResponse.json({ error: 'Booking has no customer email' }, { status: 400 })

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from,
      to: [to],
      subject,
      html: `<div style="font-family:Arial,sans-serif;max-width:640px;margin:auto;color:#15151f">
        <p>Hello ${escapeHtml(booking.contact_name ?? user?.full_name ?? 'traveller')},</p>
        <div style="white-space:pre-line">${escapeHtml(message)}</div>
        <hr style="border:none;border-top:1px solid #e5e7eb;margin:24px 0"/>
        <p style="font-size:12px;color:#667085">Booking reference: ${escapeHtml(booking.booking_reference)}</p>
      </div>`,
    }),
  })

  if (!response.ok) return NextResponse.json({ error: `Resend failed with HTTP ${response.status}` }, { status: 502 })

  await writeAdminAuditLog(auth.admin, {
    adminId: auth.user.id,
    action: 'booking.email',
    entityType: 'booking',
    entityId: booking.id,
    metadata: { subject, to },
  })

  return NextResponse.json({ ok: true })
}

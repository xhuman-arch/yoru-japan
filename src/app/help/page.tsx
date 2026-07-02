import Link from 'next/link'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'

const CATEGORIES = [
  {
    icon: '📋',
    title: 'Booking & Reservations',
    articles: [
      { q: 'How do I make a booking?', a: 'Browse our tours, select your preferred date and party size, then complete the 4-step booking form. You\'ll receive email confirmation within minutes. If you need help at any step, use the chat button or email hello@yorujapan.com.' },
      { q: 'Can I book for a group?', a: 'Yes. Our booking system accepts up to 12 travellers per reservation (our maximum group size). For groups larger than 12, contact us directly to arrange a private tour.' },
      { q: 'What information do I need to complete a booking?', a: 'You\'ll need: full names and passport numbers for all travellers, a valid email address, phone number, and payment details. Special dietary requirements or accessibility needs can be added in the notes field.' },
      { q: 'Can I hold a date without paying?', a: 'A departure is held for up to 30 minutes while you complete Stripe Checkout. The booking is confirmed only after payment succeeds.' },
    ],
  },
  {
    icon: '💳',
    title: 'Payments & Pricing',
    articles: [
      { q: 'What payment methods are accepted?', a: 'Available payment methods are shown securely by Stripe Checkout and can vary by country, currency, and device.' },
      { q: 'Are there any hidden fees?', a: 'Tour pages show an estimated starting price per person. Taxes and mandatory booking fees are shown as included; any optional add-ons will be disclosed before a booking is confirmed.' },
      { q: 'Do prices include tax?', a: 'All prices are displayed inclusive of Japanese consumption tax (10%). No additional tax is applied at checkout.' },
      { q: 'Can I pay in a currency other than USD?', a: 'Prices are displayed in USD. Your card provider will apply the current exchange rate at the time of payment. We also accept JPY for bank transfers — contact us for details.' },
    ],
  },
  {
    icon: '🔄',
    title: 'Changes & Cancellations',
    articles: [
      { q: 'Can I change my booking date?', a: 'Yes, date changes are free up to 7 days before departure, subject to availability. Changes within 7 days may incur a ¥5,000 administration fee. Contact us at hello@yorujapan.com to request a change.' },
      { q: 'How do I cancel my booking?', a: 'Log into your dashboard, go to My Bookings, and click Cancel on your reservation. Alternatively, email hello@yorujapan.com with your booking reference. Refunds are processed within 5–7 business days.' },
      { q: 'What is your cancellation policy?', a: 'Full refund if cancelled 48+ hours before departure. 50% refund for cancellations 24–48 hours before. No refund for cancellations within 24 hours. See our full Cancellation Policy for details.' },
      { q: 'What if Yoru Japan cancels a tour?', a: 'In the rare event that we cancel a tour (severe weather, unforeseen circumstances), you will receive a full refund within 2 business days and a priority rebooking option at the same price.' },
    ],
  },
  {
    icon: '🗾',
    title: 'During Your Tour',
    articles: [
      { q: 'What should I bring?', a: 'You\'ll receive a detailed packing list in your pre-departure briefing (sent 72 hours before). Generally: comfortable walking shoes, a portable charger, IC card for transit, and any personal medication. We provide reusable water bottles.' },
      { q: 'What happens if I\'m late to the meeting point?', a: 'Contact your guide immediately via the number in your briefing email. We allow up to 15 minutes before the tour proceeds. For lateness beyond 15 minutes, we\'ll do our best to reconnect you at the next stop.' },
      { q: 'Are meals included?', a: 'Each tour listing clearly states which meals are included. Where meals are included, they are at carefully selected local restaurants — not tourist buffets. Dietary requirements should be noted at booking.' },
      { q: 'What if I have an emergency during the tour?', a: 'Your guide is your first point of contact for any issue. All guides carry emergency contacts and basic first aid. In a medical emergency, Japan\'s emergency number is 119 (ambulance) or 110 (police).' },
    ],
  },
]

export default function HelpPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-24">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">

          {/* Header */}
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.4em] uppercase text-yoru-blue mb-4">Support</p>
            <h1 className="font-display text-5xl lg:text-6xl text-white mb-6">Help Center</h1>
            <p className="text-yoru-text-secondary max-w-lg mx-auto mb-8">
              Find answers to the most common questions about booking, payments, and experiencing Yoru Japan.
            </p>
            {/* Contact bar */}
            <div className="inline-flex items-center gap-6 px-6 py-4 rounded-full glass border border-yoru-border text-sm">
              <span className="text-yoru-text-secondary">Still need help?</span>
              <Link href="/contact" className="text-yoru-blue hover:text-yoru-cyan transition-colors">
                Contact support →
              </Link>
            </div>
          </div>

          {/* Categories */}
          <div className="space-y-10">
            {CATEGORIES.map(cat => (
              <div key={cat.title} className="glass border border-yoru-border rounded-2xl overflow-hidden">
                {/* Category header */}
                <div className="flex items-center gap-3 px-6 py-5 border-b border-yoru-border bg-yoru-charcoal">
                  <span className="text-2xl">{cat.icon}</span>
                  <h2 className="font-display text-xl text-white">{cat.title}</h2>
                </div>
                {/* Articles */}
                <div className="divide-y divide-yoru-border">
                  {cat.articles.map((article, i) => (
                    <div key={i} className="px-6 py-5">
                      <h3 className="font-medium text-white text-sm mb-2">{article.q}</h3>
                      <p className="text-sm text-yoru-text-secondary leading-relaxed">{article.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="mt-16 text-center glass border border-yoru-border rounded-2xl p-10">
            <p className="font-display text-2xl text-white mb-3">Didn't find your answer?</p>
            <p className="text-yoru-text-secondary text-sm mb-6">
              Our support team responds to all enquiries within 2 hours during business hours (JST 9am–8pm).
            </p>
            <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-yoru-blue text-yoru-black font-medium hover:shadow-neon-blue transition-all">
              Contact Support
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

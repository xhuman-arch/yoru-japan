import Link from 'next/link'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'

const STEPS = [
  { step: '01', icon: '🔍', title: 'Browse & discover', body: 'Explore our curated collection of tours and destinations. Filter by city, category, duration, or travel style. Every tour page gives you full itinerary detail, inclusions, reviews, and transparent pricing.' },
  { step: '02', icon: '📅', title: 'Select your dates', body: 'Choose your travel dates and party size directly from the tour page. Our real-time availability system shows you exactly which dates are open — no waiting for callbacks.' },
  { step: '03', icon: '📝', title: 'Enter traveller details', body: 'Review the live departure, inclusions, traveller details, and server-validated total.' },
  { step: '04', icon: '💳', title: 'Pay securely', body: 'Complete payment on Stripe Checkout. Yoru Japan never stores your card details.' },
  { step: '05', icon: '✉️', title: 'Receive confirmation', body: 'After Stripe confirms payment, your booking appears in the dashboard and a confirmation email and printable voucher are issued.' },
  { step: '06', icon: '🗾', title: 'Experience Japan', body: 'Your guide meets you at the confirmed location. From here, the only thing you need to do is be present. We handle every detail so you can experience Japan fully, without logistics in your head.' },
]

const FAQS = [
  { q: 'Can I customise a tour?', a: 'Yes. Any of our tours can be adapted for private groups. Contact us with your requirements and we\'ll build a custom itinerary within 48 hours.' },
  { q: 'What languages do your guides speak?', a: 'All Yoru Japan guides are fluent in English and Japanese. Several also speak Mandarin, Korean, French, or Bahasa Indonesia — specify your preference at booking.' },
  { q: 'Are tours suitable for solo travellers?', a: 'Absolutely. Solo travellers make up nearly 40% of our bookings. Our small group sizes (max 8–12) mean you\'ll always meet like-minded people, and our guides are experienced with solo guests.' },
  { q: 'What happens if it rains?', a: 'Japan experiences rain year-round. Our guides are trained to adapt itineraries to weather conditions — some of our most memorable tours have been in the rain. We only cancel for severe weather warnings.' },
  { q: 'Are children welcome?', a: 'Suitability varies by itinerary. Contact us with the children\'s ages and the tour you are considering so we can advise accurately.' },
]

export default function HowItWorksPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-24">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">

          {/* Header */}
          <div className="text-center mb-20">
            <p className="text-xs tracking-[0.4em] uppercase text-yoru-blue mb-4">Simple by design</p>
            <h1 className="font-display text-5xl lg:text-6xl text-white mb-6">How Yoru Japan works</h1>
            <p className="text-yoru-text-secondary max-w-xl mx-auto">From discovery to departure — everything you need to know about booking and experiencing a Yoru Japan tour.</p>
          </div>

          {/* Steps */}
          <div className="relative mb-24">
            {/* Vertical line */}
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-yoru-blue via-yoru-purple to-yoru-pink hidden lg:block" />

            <div className="space-y-8">
              {STEPS.map((s, i) => (
                <div key={s.step} className="flex gap-8 items-start">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full glass border border-yoru-blue/40 flex items-center justify-center text-yoru-blue font-mono text-xs font-medium relative z-10 bg-yoru-black">
                    {s.step}
                  </div>
                  <div className="glass border border-yoru-border rounded-2xl p-6 flex-1 hover:border-yoru-blue/30 transition-all group">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-2xl">{s.icon}</span>
                      <h3 className="font-display text-xl text-white group-hover:text-yoru-blue transition-colors capitalize">
                        {s.title}
                      </h3>
                    </div>
                    <p className="text-sm text-yoru-text-secondary leading-relaxed">{s.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ */}
          <div className="mb-20">
            <h2 className="font-display text-4xl text-white mb-10 text-center">Frequently asked questions</h2>
            <div className="space-y-4">
              {FAQS.map(faq => (
                <div key={faq.q} className="glass border border-yoru-border rounded-xl p-6">
                  <h3 className="font-medium text-white mb-2">{faq.q}</h3>
                  <p className="text-sm text-yoru-text-secondary leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <p className="text-yoru-text-secondary mb-6">Still have questions? Our team responds within 2 hours.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/tours" className="px-8 py-4 rounded-full bg-yoru-blue text-yoru-black font-medium hover:shadow-neon-blue transition-all">
                Browse Tours
              </Link>
              <Link href="/contact" className="px-8 py-4 rounded-full glass border border-yoru-border text-white hover:border-yoru-blue/40 transition-all">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

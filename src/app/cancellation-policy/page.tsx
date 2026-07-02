import Link from 'next/link'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'

const POLICY_TIERS = [
  {
    window: '48+ hours before departure',
    refund: '100%',
    description: 'Full refund of the total booking amount, processed within 5–7 business days to the original payment method.',
    color: 'text-green-400 bg-green-400/10 border-green-400/20',
  },
  {
    window: '24–48 hours before departure',
    refund: '50%',
    description: 'Half of the total booking amount is refunded. The remaining 50% covers guide allocation and preparation costs that cannot be recovered at short notice.',
    color: 'text-amber-400 bg-amber-400/10 border-amber-400/20',
  },
  {
    window: 'Less than 24 hours before departure',
    refund: '0%',
    description: 'No refund is available for cancellations within 24 hours of departure. We recommend travel insurance that covers last-minute cancellations for situations beyond your control.',
    color: 'text-yoru-pink bg-yoru-pink/10 border-yoru-pink/20',
  },
]

const EXCEPTIONS = [
  {
    title: 'Medical emergencies',
    body: 'If you or a travelling companion experience a medical emergency that prevents participation, we offer a full credit (valid 24 months) upon presentation of a medical certificate. Refunds may also be considered case-by-case.',
  },
  {
    title: 'Yoru Japan cancellations',
    body: 'If we cancel your tour for any reason (severe weather, force majeure, minimum participant numbers not met), you will receive a full 100% refund within 2 business days and priority rebooking at the same price.',
  },
  {
    title: 'Natural disasters & typhoons',
    body: 'Japan experiences typhoons primarily between June and October. If a government-issued weather warning prevents safe tour operation, we cancel and refund in full regardless of the cancellation window.',
  },
  {
    title: 'Tour date changes',
    body: 'Date changes (not cancellations) are treated differently. You may change your tour date once for free up to 7 days before departure, subject to availability. A second date change incurs a ¥5,000 administration fee.',
  },
]

export default function CancellationPolicyPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-24">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">

          {/* Header */}
          <div className="mb-14">
            <p className="text-xs tracking-[0.4em] uppercase text-yoru-blue mb-4">Policies</p>
            <h1 className="font-display text-5xl lg:text-6xl text-white mb-4">Cancellation Policy</h1>
            <p className="text-yoru-text-secondary">Last updated: January 2025</p>
          </div>

          {/* Intro */}
          <div className="glass border border-yoru-border rounded-2xl p-6 mb-10">
            <p className="text-yoru-text-secondary leading-relaxed">
              We understand that travel plans change. Our cancellation policy is designed to be fair — protecting our travellers while covering the real costs we incur preparing for each tour. We strongly recommend purchasing comprehensive travel insurance that includes cancellation coverage for all Yoru Japan bookings.
            </p>
          </div>

          {/* Policy tiers */}
          <div className="mb-14">
            <h2 className="font-display text-3xl text-white mb-8">Refund tiers</h2>
            <div className="space-y-4">
              {POLICY_TIERS.map((tier, i) => (
                <div key={i} className="glass border border-yoru-border rounded-2xl p-6 flex flex-col sm:flex-row gap-5 items-start">
                  <div className={`flex-shrink-0 px-4 py-3 rounded-xl border text-center min-w-[80px] ${tier.color}`}>
                    <p className="font-display text-3xl">{tier.refund}</p>
                    <p className="text-[10px] uppercase tracking-wide mt-1">refund</p>
                  </div>
                  <div>
                    <p className="font-medium text-white mb-2">{tier.window}</p>
                    <p className="text-sm text-yoru-text-secondary leading-relaxed">{tier.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* How to cancel */}
          <div className="mb-14">
            <h2 className="font-display text-3xl text-white mb-6">How to cancel</h2>
            <div className="glass border border-yoru-border rounded-2xl p-6 space-y-4">
              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-full bg-yoru-blue/20 flex items-center justify-center text-yoru-blue text-sm font-medium flex-shrink-0">1</div>
                <div>
                  <p className="font-medium text-white text-sm mb-1">Via your dashboard</p>
                  <p className="text-sm text-yoru-text-secondary">Log in → My Bookings → click Cancel on the relevant booking. Cancellations made this way are processed automatically.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-full bg-yoru-blue/20 flex items-center justify-center text-yoru-blue text-sm font-medium flex-shrink-0">2</div>
                <div>
                  <p className="font-medium text-white text-sm mb-1">Via email</p>
                  <p className="text-sm text-yoru-text-secondary">Email hello@yorujapan.com with your booking reference and reason. We respond within 2 hours during business hours (JST 9am–8pm).</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-full bg-yoru-blue/20 flex items-center justify-center text-yoru-blue text-sm font-medium flex-shrink-0">3</div>
                <div>
                  <p className="font-medium text-white text-sm mb-1">Refund timeline</p>
                  <p className="text-sm text-yoru-text-secondary">All refunds are processed within 5–7 business days. The time for funds to appear in your account depends on your bank or card provider (typically 3–10 days).</p>
                </div>
              </div>
            </div>
          </div>

          {/* Exceptions */}
          <div className="mb-14">
            <h2 className="font-display text-3xl text-white mb-8">Exceptions & special circumstances</h2>
            <div className="space-y-4">
              {EXCEPTIONS.map(ex => (
                <div key={ex.title} className="glass border border-yoru-border rounded-xl p-5">
                  <h3 className="font-medium text-white mb-2">{ex.title}</h3>
                  <p className="text-sm text-yoru-text-secondary leading-relaxed">{ex.body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Travel insurance */}
          <div className="glass border border-yoru-blue/20 rounded-2xl p-6 mb-10">
            <h3 className="font-display text-2xl text-white mb-3">💡 We recommend travel insurance</h3>
            <p className="text-sm text-yoru-text-secondary leading-relaxed">
              Comprehensive travel insurance protects you against cancellations due to illness, family emergencies, flight disruptions, and natural disasters — situations that fall outside our standard refund policy. We particularly recommend policies that include "cancel for any reason" (CFAR) coverage.
            </p>
          </div>

          {/* Contact */}
          <div className="text-center">
            <p className="text-yoru-text-secondary mb-4">Questions about our policy?</p>
            <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass border border-yoru-border text-white hover:border-yoru-blue/40 transition-all">
              Contact our team
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

import Link from 'next/link'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'

const SECTIONS = [
  {
    title: '1. Acceptance of Terms',
    body: `By accessing or using the Yoru Japan website and booking platform, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any part of these terms, you may not use our services. These terms apply to all visitors, users, and customers of Yoru Japan.`,
  },
  {
    title: '2. Booking & Contract',
    body: `A booking is confirmed when you receive a written confirmation email with a unique booking reference number. At this point, a contract is formed between you and Yoru Japan. The contract is subject to these Terms of Service and any specific terms stated on the tour page. Yoru Japan reserves the right to refuse any booking at its discretion.`,
  },
  {
    title: '3. Pricing & Payment',
    body: `Prices are displayed in USD as starting prices per person and include mandatory booking fees unless otherwise stated. Availability and the final total are validated on the server before Stripe Checkout. A reservation is confirmed only after successful payment. Card details are collected and processed by Stripe and are not stored by Yoru Japan.`,
  },
  {
    title: '4. Cancellations & Refunds',
    body: `Our full cancellation and refund policy is available at yorujapan.com/cancellation-policy. In summary: cancellations made 48+ hours before departure receive a full refund; 24–48 hours receive 50%; within 24 hours receive no refund. Yoru Japan reserves the right to cancel tours due to circumstances beyond our control (weather, force majeure, insufficient bookings) and will provide full refunds in such cases.`,
  },
  {
    title: '5. User Accounts',
    body: `To complete a booking, you must create an account using a valid email address. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You must notify us immediately at hello@yorujapan.com if you suspect unauthorised use of your account. Yoru Japan reserves the right to terminate accounts that violate these terms.`,
  },
  {
    title: '6. Participant Responsibilities',
    body: `You are responsible for ensuring all travellers in your booking are fit to participate in the selected tour. You must disclose any medical conditions, dietary requirements, or mobility limitations at the time of booking. Yoru Japan guides reserve the right to exclude any participant whose behaviour endangers themselves or others, without refund. Participants must follow all instructions from guides and comply with local laws throughout the tour.`,
  },
  {
    title: '7. Liability Limitation',
    body: `Yoru Japan's liability is limited to the total amount paid for the tour in question. We are not liable for: delays or cancellations caused by weather, acts of nature, or government action; loss or theft of personal property; personal injury not caused by Yoru Japan's direct negligence; or any indirect, consequential, or incidental damages. We strongly recommend comprehensive travel insurance for all bookings.`,
  },
  {
    title: '8. Intellectual Property',
    body: `All content on the Yoru Japan website — including text, photographs, logos, and design — is the property of Yoru Japan or its licensors and is protected by copyright law. You may not reproduce, distribute, or use any content without express written permission. User-submitted content (reviews, photos) remains your property but grants Yoru Japan a non-exclusive licence to use it for marketing purposes.`,
  },
  {
    title: '9. Privacy',
    body: `Your privacy is important to us. We collect and process personal data only as necessary to provide our services. We do not sell your data to third parties. Full details of how we collect, store, and use your data are available in our Privacy Policy. By using our services, you consent to the data practices described therein.`,
  },
  {
    title: '10. Governing Law',
    body: `These Terms of Service are governed by and construed in accordance with the laws of Japan. Any disputes arising from these terms or your use of Yoru Japan services shall be subject to the exclusive jurisdiction of the courts of Tokyo, Japan. If any provision of these terms is found to be unenforceable, the remaining provisions will continue in full force and effect.`,
  },
  {
    title: '11. Changes to Terms',
    body: `Yoru Japan reserves the right to modify these Terms of Service at any time. Changes will be posted on this page with an updated date. Continued use of our services after changes are posted constitutes acceptance of the new terms. For significant changes, we will notify registered users by email at least 14 days in advance.`,
  },
  {
    title: '12. Contact',
    body: `For questions about these Terms of Service, contact us at: hello@yorujapan.com or write to: Yoru Japan K.K., 3-7-1 Shinjuku, Shinjuku-ku, Tokyo 160-0022, Japan.`,
  },
]

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-24">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">

          {/* Header */}
          <div className="mb-12">
            <p className="text-xs tracking-[0.4em] uppercase text-yoru-blue mb-4">Legal</p>
            <h1 className="font-display text-5xl lg:text-6xl text-white mb-4">Terms of Service</h1>
            <div className="flex flex-wrap gap-4 text-sm text-yoru-text-muted">
              <span>Effective: January 1, 2025</span>
              <span>·</span>
              <span>Last updated: January 1, 2025</span>
            </div>
          </div>

          {/* Intro box */}
          <div className="glass border border-yoru-blue/20 rounded-2xl p-6 mb-10">
            <p className="text-yoru-text-secondary leading-relaxed text-sm">
              These Terms of Service govern your use of Yoru Japan's website, booking platform, and travel services. Please read them carefully before making a booking. If you have any questions, contact us at{' '}
              <a href="mailto:hello@yorujapan.com" className="text-yoru-blue hover:text-yoru-cyan transition-colors">
                hello@yorujapan.com
              </a>
              {' '}before proceeding.
            </p>
          </div>

          {/* Table of contents */}
          <div className="glass border border-yoru-border rounded-2xl p-6 mb-12">
            <h2 className="font-medium text-white text-sm mb-4">Table of Contents</h2>
            <div className="grid sm:grid-cols-2 gap-1.5">
              {SECTIONS.map((s, i) => (
                <a
                  key={i}
                  href={`#section-${i}`}
                  className="text-xs text-yoru-text-secondary hover:text-yoru-blue transition-colors"
                >
                  {s.title}
                </a>
              ))}
            </div>
          </div>

          {/* Sections */}
          <div className="space-y-8 mb-16">
            {SECTIONS.map((section, i) => (
              <div
                key={i}
                id={`section-${i}`}
                className="glass border border-yoru-border rounded-2xl p-6 scroll-mt-24"
              >
                <h2 className="font-display text-xl text-white mb-4">{section.title}</h2>
                <p className="text-sm text-yoru-text-secondary leading-relaxed">{section.body}</p>
              </div>
            ))}
          </div>

          {/* Footer note */}
          <div className="text-center">
            <p className="text-yoru-text-muted text-sm mb-4">
              Questions about our terms?
            </p>
            <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass border border-yoru-border text-white hover:border-yoru-blue/40 transition-all text-sm">
              Contact our team
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

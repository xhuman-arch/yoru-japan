import Image from 'next/image'
import Link from 'next/link'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'

const COMMITMENTS = [
  {
    icon: '🏘️',
    title: 'Local-first economy',
    body: 'Every accommodation, restaurant, and guide we work with is locally owned and operated. We refuse to partner with international chains or any business that doesn\'t return meaningful value to the local community. Over 94% of what you pay goes directly to people in the destination.',
  },
  {
    icon: '🌿',
    title: 'Carbon-conscious travel',
    body: 'We offset 110% of the carbon footprint of every Yoru Japan tour through verified reforestation projects in Hokkaido and Okinawa. We also actively route itineraries to use Japan\'s extraordinary rail network rather than private vehicles wherever possible.',
  },
  {
    icon: '🎋',
    title: 'Cultural preservation',
    body: 'We partner with the Kyoto Cultural Heritage Foundation and the Okinawa Ryukyu Cultural Institute to fund the restoration and maintenance of sites we visit. A portion of every booking contributes directly to these projects.',
  },
  {
    icon: '👥',
    title: 'Small groups, always',
    body: 'Our maximum group size of 12 is not a selling point — it\'s a principle. Large tour groups damage the very places they visit and diminish the experience for everyone. We will never scale our group sizes to increase revenue.',
  },
  {
    icon: '🐢',
    title: 'Wildlife protection',
    body: 'Our Okinawa marine experiences operate under strict no-touch, no-feed protocols. We work with the Kerama Islands Marine Protected Area to monitor coral health and ensure our snorkelling activities have zero measurable impact.',
  },
  {
    icon: '♻️',
    title: 'Waste elimination',
    body: 'Yoru Japan tours are paperless. All documents, briefings, and confirmations are digital. We provide reusable water bottles to all guests and have eliminated single-use plastics from every aspect of our operations since 2021.',
  },
]

const NUMBERS = [
  { value: '94%', label: 'Revenue stays local' },
  { value: '110%', label: 'Carbon offset' },
  { value: '¥12M+', label: 'Donated to cultural preservation' },
  { value: '0', label: 'Single-use plastics since 2021' },
]

export default function SustainabilityPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        {/* Hero */}
        <div className="relative h-72 lg:h-[420px] flex items-end overflow-hidden">
          <Image
            src="/images/remote/photo-1545569341-9eb8b30979d9.jpg"
            alt="Japan nature"
            fill className="object-cover opacity-60" sizes="100vw" priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-yoru-black via-yoru-black/30 to-transparent" />
          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pb-14 w-full">
            <p className="text-xs tracking-[0.4em] uppercase text-yoru-blue mb-4">Responsible travel</p>
            <h1 className="font-display text-5xl lg:text-6xl text-white">Sustainability</h1>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">

          {/* Intro */}
          <div className="max-w-3xl mb-20">
            <h2 className="font-display text-4xl text-white mb-6">
              Travel that gives more than it takes
            </h2>
            <p className="text-yoru-text-secondary leading-relaxed text-base mb-4">
              Japan is experiencing unprecedented pressure from mass tourism. Kyoto's most delicate neighbourhoods are overcrowded. Coral reefs around Okinawa are bleaching. Ancient temples are being damaged by sheer visitor volume. The places we love most are under threat from the very activity that brings us to them.
            </p>
            <p className="text-yoru-text-secondary leading-relaxed text-base">
              At Yoru Japan, sustainability is not a marketing claim — it is the operating principle behind every decision we make. We believe the only defensible way to run a travel company is to leave every place we visit measurably better than we found it.
            </p>
          </div>

          {/* Numbers */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
            {NUMBERS.map(n => (
              <div key={n.label} className="glass border border-yoru-border rounded-2xl p-6 text-center">
                <p className="font-display text-4xl text-yoru-blue mb-2">{n.value}</p>
                <p className="text-sm text-yoru-text-secondary">{n.label}</p>
              </div>
            ))}
          </div>

          {/* Commitments */}
          <div className="mb-20">
            <h2 className="font-display text-4xl text-white mb-12">Our commitments</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {COMMITMENTS.map(c => (
                <div key={c.title} className="glass border border-yoru-border rounded-2xl p-6 hover:border-yoru-blue/30 transition-all">
                  <span className="text-3xl block mb-4">{c.icon}</span>
                  <h3 className="font-display text-xl text-white mb-3">{c.title}</h3>
                  <p className="text-sm text-yoru-text-secondary leading-relaxed">{c.body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Partners */}
          <div className="glass border border-yoru-border rounded-2xl p-10 mb-20">
            <h2 className="font-display text-3xl text-white mb-6">Our partners</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { name: 'Kyoto Cultural Heritage Foundation', role: 'Temple & shrine restoration funding', since: 'Partner since 2018' },
                { name: 'Okinawa Ryukyu Cultural Institute', role: 'Cultural preservation & education', since: 'Partner since 2019' },
                { name: 'Hokkaido Reforestation Project', role: 'Carbon offset & native forest restoration', since: 'Partner since 2020' },
              ].map(p => (
                <div key={p.name} className="p-4 rounded-xl bg-yoru-card border border-yoru-border">
                  <p className="text-white font-medium text-sm mb-1">{p.name}</p>
                  <p className="text-xs text-yoru-text-secondary mb-2">{p.role}</p>
                  <p className="text-xs text-yoru-blue">{p.since}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <p className="text-yoru-text-secondary mb-6 max-w-lg mx-auto">
              Every booking you make with Yoru Japan is a vote for a different kind of travel.
            </p>
            <Link href="/tours" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-yoru-blue text-yoru-black font-medium hover:shadow-neon-blue transition-all">
              Book a responsible tour
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

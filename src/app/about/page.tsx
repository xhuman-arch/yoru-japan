import Image from 'next/image'
import Link from 'next/link'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'

const TEAM = [
  { name: 'Haruki Tanaka', role: 'Co-Founder & CEO', bio: 'Former senior guide at a luxury Tokyo hotel, Haruki has spent 15 years curating bespoke Japan experiences for international travellers.', image: '/images/remote/avatar-11.jpg' },
  { name: 'Yuki Shimizu',  role: 'Co-Founder & Head of Experiences', bio: 'A Kyoto native and cultural historian, Yuki designs every itinerary with an obsessive attention to authenticity and depth.', image: '/images/remote/avatar-47.jpg' },
  { name: 'James Okafor',  role: 'Head of Operations', bio: 'With a background in boutique travel logistics across Southeast Asia, James ensures every journey runs with quiet precision.', image: '/images/remote/avatar-52.jpg' },
  { name: 'Sora Miyamoto', role: 'Lead Guide — Tokyo & Kyoto', bio: 'Sora speaks five languages and has guided over 2,000 travellers through Japan\'s most extraordinary places.', image: '/images/remote/avatar-44.jpg' },
]

const VALUES = [
  { icon: '⛩️', title: 'Depth over breadth', body: 'We believe one profound experience is worth more than ten rushed checkboxes. Every Yoru itinerary is designed to go deeper, not faster.' },
  { icon: '🌿', title: 'Sustainable travel', body: 'We work exclusively with locally-owned accommodation, restaurants, and guides. Your travel spending stays in the communities you visit.' },
  { icon: '✨', title: 'Premium without pretension', body: 'Luxury means access, knowledge, and care — not champagne on arrival. We define premium by the quality of experience, not the price of the hotel.' },
  { icon: '🗺️', title: 'Honest curation', body: 'We only offer destinations and experiences we know intimately. If we haven\'t been there recently, we don\'t sell it.' },
]

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">

        {/* Hero */}
        <div className="relative h-80 lg:h-[480px] flex items-end overflow-hidden">
          <Image src="/images/cities/kyoto-2026.webp" alt="Kyoto's Higashiyama district at golden hour" fill className="object-cover opacity-70" sizes="100vw" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-yoru-black via-yoru-black/30 to-transparent" />
          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pb-16 w-full">
            <p className="text-xs tracking-[0.4em] uppercase text-yoru-blue mb-4">Our story</p>
            <h1 className="font-display text-5xl lg:text-7xl text-white">About Yoru Japan</h1>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">

          {/* Mission */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
            <div>
              <h2 className="font-display text-4xl text-white mb-6">We believe Japan deserves better than the average tour</h2>
              <div className="space-y-4 text-yoru-text-secondary leading-relaxed">
                <p>Yoru Japan was founded in 2016 by two people who loved Japan so deeply they couldn't stop themselves from sharing it. Haruki grew up in Tokyo and spent his career watching foreign visitors race between landmarks, never quite reaching the Japan that exists beneath the surface. Yuki studied Japanese cultural history in Kyoto and watched entire neighbourhoods transform under the pressure of mass tourism.</p>
                <p>They built Yoru Japan as the travel company they wished existed — one that moved at the pace of understanding rather than the pace of itineraries. One that knew the 6am light at Fushimi Inari, the best seat at a Golden Gai bar, the exact week the lavender peaks in Furano.</p>
                <p>Today, Yoru Japan has guided over 12,000 travellers through Japan's most extraordinary places. Our team of 22 guides, designers, and logistics specialists operates across Tokyo, Kyoto, Osaka, Hokkaido, and Okinawa — every one of them a genuine expert in their city.</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: '12,480+', label: 'Travellers guided' },
                { value: '9 years', label: 'In operation' },
                { value: '4.9 ★', label: 'Average rating' },
                { value: '22',     label: 'Expert guides' },
              ].map(s => (
                <div key={s.label} className="glass border border-yoru-border rounded-2xl p-6 flex flex-col justify-center">
                  <p className="font-display text-4xl text-yoru-blue mb-2">{s.value}</p>
                  <p className="text-sm text-yoru-text-secondary">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Values */}
          <div className="mb-24">
            <p className="text-xs tracking-[0.4em] uppercase text-yoru-blue mb-4">What we believe</p>
            <h2 className="font-display text-4xl text-white mb-12">Our values</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {VALUES.map(v => (
                <div key={v.title} className="glass border border-yoru-border rounded-2xl p-6">
                  <span className="text-3xl block mb-4">{v.icon}</span>
                  <h3 className="font-display text-xl text-white mb-3">{v.title}</h3>
                  <p className="text-sm text-yoru-text-secondary leading-relaxed">{v.body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Team */}
          <div className="mb-24">
            <p className="text-xs tracking-[0.4em] uppercase text-yoru-blue mb-4">The people</p>
            <h2 className="font-display text-4xl text-white mb-12">Meet our team</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {TEAM.map(member => (
                <div key={member.name} className="glass border border-yoru-border rounded-2xl overflow-hidden group">
                  <div className="relative h-48 overflow-hidden">
                    <Image src={member.image} alt={member.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="300px" />
                    <div className="absolute inset-0 bg-gradient-to-t from-yoru-black/60 to-transparent" />
                  </div>
                  <div className="p-5">
                    <p className="font-medium text-white">{member.name}</p>
                    <p className="text-xs text-yoru-blue mb-3">{member.role}</p>
                    <p className="text-xs text-yoru-text-secondary leading-relaxed">{member.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center glass border border-yoru-border rounded-2xl p-12">
            <p className="ja text-yoru-blue text-3xl mb-4">日本の美しさを世界へ</p>
            <p className="text-yoru-text-secondary text-sm mb-2 italic">"Bringing Japan's beauty to the world"</p>
            <p className="text-yoru-text-secondary mb-8 max-w-lg mx-auto mt-6">
              Ready to discover Japan the way it deserves to be experienced?
            </p>
            <Link href="/tours" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-yoru-blue text-yoru-black font-medium hover:shadow-neon-blue transition-all">
              Explore Our Tours
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

import Image from 'next/image'
import Link from 'next/link'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'

const PRESS_MENTIONS = [
  {
    outlet: 'Condé Nast Traveller',
    quote: 'Yoru Japan has fundamentally changed what we expect from a guided Japan experience. This is travel at its most considered.',
    date: 'March 2025',
    type: 'Feature',
  },
  {
    outlet: 'The Guardian',
    quote: 'In a sea of group tour operators, Yoru Japan stands apart — intimate, knowledgeable, and deeply respectful of the places it visits.',
    date: 'November 2024',
    type: 'Review',
  },
  {
    outlet: 'Monocle Magazine',
    quote: 'The gold standard for Japan travel. Their Tokyo After Dark experience should be on every serious traveller\'s list.',
    date: 'September 2024',
    type: 'Award',
  },
  {
    outlet: 'Lonely Planet',
    quote: 'Best small-group Japan tour operator 2024. Yoru Japan\'s commitment to authenticity and local partnerships is unmatched.',
    date: 'January 2024',
    type: 'Award',
  },
  {
    outlet: 'Financial Times',
    quote: 'A travel startup that actually understands what premium means — not more champagne, but more meaning.',
    date: 'July 2024',
    type: 'Feature',
  },
  {
    outlet: 'Time Out Tokyo',
    quote: 'If you\'re visiting Japan for the first time (or the fifth), Yoru Japan will show you things you\'d never find alone.',
    date: 'April 2024',
    type: 'Review',
  },
]

const AWARDS = [
  { year: '2025', award: 'Best Luxury Tour Operator — Asia', body: 'World Travel Awards' },
  { year: '2024', award: 'Most Sustainable Travel Company — Japan', body: 'Green Travel Awards' },
  { year: '2024', award: 'Best Small Group Tour — Japan', body: 'Lonely Planet Traveller Awards' },
  { year: '2023', award: 'Editors\' Choice — Japan Experiences', body: 'Condé Nast Traveller' },
  { year: '2023', award: 'Top 10 Travel Startups to Watch', body: 'Skift Magazine' },
  { year: '2022', award: 'Cultural Experience of the Year', body: 'Japan Tourism Agency' },
]

const TYPE_STYLES: Record<string, string> = {
  Feature: 'text-yoru-blue bg-yoru-blue/10 border-yoru-blue/20',
  Review:  'text-yoru-purple bg-yoru-purple/10 border-yoru-purple/20',
  Award:   'text-amber-400 bg-amber-400/10 border-amber-400/20',
}

export default function PressPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-24">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">

          {/* Header */}
          <div className="mb-16">
            <p className="text-xs tracking-[0.4em] uppercase text-yoru-blue mb-4">Media & press</p>
            <h1 className="font-display text-5xl lg:text-6xl text-white mb-6">Press Room</h1>
            <p className="text-yoru-text-secondary max-w-xl">
              Media enquiries, press kit downloads, and editorial coverage of Yoru Japan.
            </p>
          </div>

          {/* Press contact */}
          <div className="glass border border-yoru-blue/30 rounded-2xl p-8 mb-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-2xl text-white mb-2">Press enquiries</h2>
              <p className="text-yoru-text-secondary text-sm">
                For interviews, press trips, image requests, and media kits.
              </p>
              <p className="text-yoru-blue mt-2 text-sm">press@yorujapan.com</p>
            </div>
            <div className="flex gap-3 flex-shrink-0">
              <a
                href="#"
                className="px-5 py-2.5 rounded-full glass border border-yoru-border text-sm text-white hover:border-yoru-blue/40 transition-all"
              >
                Download Press Kit
              </a>
              <Link
                href="/contact"
                className="px-5 py-2.5 rounded-full bg-yoru-blue text-yoru-black text-sm font-medium hover:shadow-neon-blue transition-all"
              >
                Contact Us
              </Link>
            </div>
          </div>

          {/* Press mentions */}
          <div className="mb-16">
            <h2 className="font-display text-3xl text-white mb-8">In the press</h2>
            <div className="grid md:grid-cols-2 gap-5">
              {PRESS_MENTIONS.map((item, i) => (
                <div key={i} className="glass border border-yoru-border rounded-2xl p-6 hover:border-yoru-blue/30 transition-all">
                  <div className="flex items-start justify-between mb-4">
                    <p className="font-display text-xl text-white">{item.outlet}</p>
                    <span className={`text-[10px] px-2.5 py-1 rounded-full border ${TYPE_STYLES[item.type]}`}>
                      {item.type}
                    </span>
                  </div>
                  <p className="text-yoru-text-secondary text-sm leading-relaxed italic mb-4">
                    "{item.quote}"
                  </p>
                  <p className="text-xs text-yoru-text-muted">{item.date}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Awards */}
          <div className="mb-16">
            <h2 className="font-display text-3xl text-white mb-8">Awards & recognition</h2>
            <div className="glass border border-yoru-border rounded-2xl overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-yoru-border text-[10px] text-yoru-text-muted uppercase tracking-widest">
                    <th className="text-left p-4">Year</th>
                    <th className="text-left p-4">Award</th>
                    <th className="text-left p-4 hidden md:table-cell">Awarding Body</th>
                  </tr>
                </thead>
                <tbody>
                  {AWARDS.map((award, i) => (
                    <tr key={i} className="border-b border-yoru-border last:border-none hover:bg-yoru-muted/20 transition-colors">
                      <td className="p-4 text-yoru-blue font-mono text-xs">{award.year}</td>
                      <td className="p-4 text-white">{award.award}</td>
                      <td className="p-4 text-yoru-text-secondary hidden md:table-cell">{award.body}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Brand assets */}
          <div>
            <h2 className="font-display text-3xl text-white mb-8">Brand assets</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { label: 'Logo Pack', desc: 'SVG, PNG (light & dark)', icon: '🎨' },
                { label: 'Photography', desc: 'High-res destination images', icon: '📸' },
                { label: 'Brand Guidelines', desc: 'Colours, fonts, usage rules', icon: '📋' },
              ].map(asset => (
                <div key={asset.label} className="glass border border-yoru-border rounded-xl p-5 flex items-center gap-4 hover:border-yoru-blue/30 transition-all cursor-pointer group">
                  <span className="text-3xl">{asset.icon}</span>
                  <div>
                    <p className="text-white font-medium text-sm group-hover:text-yoru-blue transition-colors">{asset.label}</p>
                    <p className="text-xs text-yoru-text-muted">{asset.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

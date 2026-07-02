import Image from 'next/image'
import Link from 'next/link'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { destinations } from '@/data'

export default function DestinationsPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-20 pb-24">
        {/* Hero */}
        <div className="relative h-72 lg:h-96 flex items-end overflow-hidden">
          <Image
            src="/images/cities/japan-hero-2026.webp"
            alt="Japan destinations"
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-yoru-black via-yoru-black/40 to-transparent" />
          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pb-12 w-full">
            <p className="text-xs tracking-[0.4em] uppercase text-yoru-blue mb-3">Discover Japan</p>
            <h1 className="font-display text-5xl lg:text-6xl text-white">Destinations</h1>
          </div>
        </div>

        {/* Grid */}
        <div className="max-w-7xl mx-auto px-6 lg:px-8 mt-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {destinations.map((dest, i) => (
              <Link
                key={dest.id}
                href={`/destinations/${dest.slug}`}
                className="group relative overflow-hidden rounded-2xl border border-yoru-border bg-yoru-card hover:border-yoru-blue/30 hover:shadow-neon-blue transition-all duration-500"
              >
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={dest.cover_image}
                    alt={dest.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-yoru-card via-transparent to-transparent" />
                </div>
                <div className="p-5">
                  <div className="flex items-baseline justify-between mb-1">
                    <h2 className="font-display text-2xl text-white group-hover:text-yoru-blue transition-colors">
                      {dest.name}
                    </h2>
                    <span className="ja text-sm text-yoru-blue">{dest.name_ja}</span>
                  </div>
                  <p className="text-xs text-yoru-text-muted mb-3">{dest.region}</p>
                  <p className="text-sm text-yoru-text-secondary line-clamp-2 leading-relaxed">
                    {dest.short_description}
                  </p>
                  <div className="mt-4 pt-4 border-t border-yoru-border text-xs text-yoru-text-muted">
                    Best time: {dest.best_season.split('·')[0].trim()}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

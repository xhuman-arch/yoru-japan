import Link from 'next/link'
import { Navbar } from '@/components/layout/Navbar'

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen flex items-center justify-center px-6">
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-yoru-purple/8 blur-[120px] pointer-events-none" />

        <div className="relative z-10 text-center max-w-lg">
          {/* Japanese 404 */}
          <p className="ja text-8xl text-yoru-border mb-2 select-none">四〇四</p>
          <p className="font-display text-7xl text-white mb-2">404</p>
          <p className="text-yoru-blue text-xs tracking-[0.4em] uppercase mb-8">
            Page not found
          </p>
          <p className="text-yoru-text-secondary mb-10 leading-relaxed">
            The page you're looking for doesn't exist or has been moved. Let's get you back on track.
          </p>

          {/* Links */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/"
              className="px-8 py-3.5 rounded-full bg-yoru-blue text-yoru-black font-medium hover:shadow-neon-blue transition-all"
            >
              Back to Home
            </Link>
            <Link
              href="/tours"
              className="px-8 py-3.5 rounded-full glass border border-yoru-border text-white hover:border-yoru-blue/40 transition-all"
            >
              Browse Tours
            </Link>
          </div>

          {/* Quick links */}
          <div className="mt-12 flex flex-wrap justify-center gap-4 text-sm">
            {[
              { href: '/destinations', label: 'Destinations' },
              { href: '/how-it-works', label: 'How It Works' },
              { href: '/contact',      label: 'Contact' },
              { href: '/help',         label: 'Help Center' },
            ].map(link => (
              <Link
                key={link.href}
                href={link.href}
                className="text-yoru-text-muted hover:text-yoru-blue transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </main>
    </>
  )
}

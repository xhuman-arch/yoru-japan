import Link from 'next/link'

const footerLinks = {
  Explore: [
    { label: 'All Tours',     href: '/tours' },
    { label: 'Destinations',  href: '/destinations' },
    { label: 'Seasonal Tours',href: '/tours?category=seasonal' },
    { label: 'Luxury Escapes',href: '/tours?category=luxury' },
  ],
  Company: [
    { label: 'About Us',      href: '/about' },
    { label: 'How It Works',  href: '/how-it-works' },
    { label: 'Sustainability', href: '/sustainability' },
    { label: 'Press',         href: '/press' },
  ],
  Support: [
    { label: 'Help Center',   href: '/help' },
    { label: 'Cancellation',  href: '/cancellation-policy' },
    { label: 'Contact',       href: '/contact' },
    { label: 'Terms',         href: '/terms' },
  ],
}

export function Footer() {
  return (
    <footer className="w-full overflow-x-hidden border-t border-yoru-border bg-yoru-charcoal">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <span className="text-3xl font-display text-white">夜</span>
              <div className="flex flex-col leading-none">
                <span className="text-sm font-medium tracking-[0.3em] text-white uppercase">Yoru</span>
                <span className="text-[10px] tracking-[0.5em] text-yoru-text-secondary uppercase">Japan</span>
              </div>
            </div>
            <p className="text-sm text-yoru-text-secondary leading-relaxed max-w-xs">
              Premium curated travel experiences across Japan's most extraordinary cities and landscapes.
            </p>
            <div className="mt-6 flex gap-4">
              {['ig', 'tw', 'yt'].map(s => (
                <div key={s} className="w-9 h-9 rounded-full glass flex items-center justify-center text-xs text-yoru-text-muted hover:text-white hover:border-glow-blue cursor-pointer transition-all" />
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-yoru-text-muted mb-5">
                {group}
              </p>
              <ul className="space-y-3">
                {links.map(link => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-yoru-text-secondary hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-yoru-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-yoru-text-muted">
            © {new Date().getFullYear()} Yoru Japan. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <span className="text-xs text-yoru-text-muted ja">日本の美しさを世界へ</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Globe, User, Heart, LogOut } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useAuthStore, useUIStore } from '@/store'
import { createClient } from '@/lib/supabase/client'

const NAV_LINKS = [
  { href: '/destinations', label: 'Destinations' },
  { href: '/tours',        label: 'Tours' },
  { href: '/how-it-works', label: 'How It Works' },
  { href: '/about',        label: 'About' },
]

export function Navbar() {
  const pathname               = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [currentSearch, setCurrentSearch] = useState('')
  const { user }               = useAuthStore()
  const { mobileNavOpen, setMobileNavOpen } = useUIStore()
  const supabase               = createClient()

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    setCurrentSearch(window.location.search)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const loginHref = `/auth/login?redirectTo=${encodeURIComponent(`${pathname}${currentSearch}`)}`

  async function handleSignOut() {
    await supabase.auth.signOut()
    window.location.href = '/'
  }

  return (
    <>
      <nav
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          scrolled ? 'navbar-blur' : 'bg-transparent'
        )}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <span className="text-2xl lg:text-3xl font-display font-light tracking-widest text-white group-hover:text-glow-blue transition-all duration-300">
                夜
              </span>
              <div className="flex flex-col leading-none">
                <span className="text-sm font-medium tracking-[0.3em] text-white uppercase">
                  Yoru
                </span>
                <span className="text-[10px] tracking-[0.5em] text-yoru-text-secondary uppercase">
                  Japan
                </span>
              </div>
            </Link>

            {/* Desktop nav links */}
            <div className="hidden lg:flex items-center gap-8">
              {NAV_LINKS.map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'link-underline text-sm tracking-wide transition-colors duration-200',
                    pathname === link.href
                      ? 'text-yoru-blue'
                      : 'text-yoru-text-secondary hover:text-white'
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Desktop right actions */}
            <div className="hidden lg:flex items-center gap-4">
              {user ? (
                <div className="flex items-center gap-3">
                  <Link
                    href="/dashboard?tab=favorites"
                    className="p-2 text-yoru-text-secondary hover:text-yoru-pink transition-colors"
                    title="Favorites"
                  >
                    <Heart size={18} />
                  </Link>
                  <Link
                    href="/dashboard"
                    className="flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-white hover:border-glow-blue transition-all duration-300"
                  >
                    <User size={14} />
                    <span>{user.full_name.split(' ')[0]}</span>
                  </Link>
                  <button
                    onClick={handleSignOut}
                    className="p-2 text-yoru-text-muted hover:text-yoru-pink transition-colors"
                    title="Sign out"
                  >
                    <LogOut size={16} />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <Link
                    href={loginHref}
                    className="text-sm text-yoru-text-secondary hover:text-white transition-colors tracking-wide"
                  >
                    Sign in
                  </Link>
                  <Link
                    href="/auth/register"
                    className="px-5 py-2 rounded-full bg-yoru-blue text-yoru-black text-sm font-medium hover:shadow-neon-blue transition-all duration-300"
                  >
                    Get Started
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              type="button"
              aria-label={mobileNavOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileNavOpen}
              className="lg:hidden p-2 text-yoru-text-secondary hover:text-white transition-colors"
              onClick={() => setMobileNavOpen(!mobileNavOpen)}
            >
              {mobileNavOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile nav overlay */}
      <AnimatePresence>
        {mobileNavOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 glass pt-20 overflow-y-auto"
          >
            <div className="flex flex-col gap-6 p-8">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <Link
                    href={link.href}
                    className="text-2xl font-display text-white hover:text-yoru-blue transition-colors"
                    onClick={() => setMobileNavOpen(false)}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <div className="mt-4 pt-4 border-t border-yoru-border flex flex-col gap-3">
                {user ? (
                  <>
                    <Link href="/dashboard" onClick={() => setMobileNavOpen(false)}
                      className="text-yoru-text-secondary hover:text-white transition-colors">
                      Dashboard
                    </Link>
                    <button onClick={handleSignOut} className="text-left text-yoru-pink">
                      Sign out
                    </button>
                  </>
                ) : (
                  <>
                    <Link href={loginHref} onClick={() => setMobileNavOpen(false)}
                      className="text-yoru-text-secondary hover:text-white transition-colors">
                      Sign in
                    </Link>
                    <Link href="/auth/register" onClick={() => setMobileNavOpen(false)}
                      className="inline-flex w-fit px-6 py-3 rounded-full bg-yoru-blue text-yoru-black font-medium">
                      Get Started
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

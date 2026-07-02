'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard, Map, Package, Users, BookOpen,
  ArrowUpRight, Menu, X, LogOut
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { createClient } from '@/lib/supabase/client'

const ADMIN_NAV = [
  { href: '/admin',               label: 'Overview',      icon: LayoutDashboard, exact: true },
  { href: '/admin/tours',         label: 'Tours',         icon: Package },
  { href: '/admin/destinations',  label: 'Destinations',  icon: Map },
  { href: '/admin/bookings',      label: 'Bookings',      icon: BookOpen },
  { href: '/admin/users',         label: 'Users',         icon: Users },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const supabase = createClient()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  async function handleSignOut() {
    await supabase.auth.signOut()
    window.location.href = '/'
  }

  const Sidebar = () => (
    <aside className="flex flex-col w-56 min-h-screen border-r border-yoru-border bg-yoru-charcoal">
      <div className="p-6 border-b border-yoru-border">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl font-display text-white">夜</span>
          <div>
            <p className="text-xs font-medium tracking-widest text-white uppercase">Yoru</p>
            <p className="text-[9px] tracking-widest text-yoru-text-muted uppercase">Admin Panel</p>
          </div>
        </Link>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {ADMIN_NAV.map(item => {
          const Icon = item.icon
          const isActive = item.exact
            ? pathname === item.href
            : pathname.startsWith(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setSidebarOpen(false)}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all',
                isActive
                  ? 'bg-yoru-blue/15 text-yoru-blue'
                  : 'text-yoru-text-secondary hover:text-white hover:bg-yoru-muted/40'
              )}
            >
              <Icon size={15} />
              {item.label}
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-yoru-border space-y-2">
        <Link
          href="/"
          className="flex items-center gap-2 text-xs text-yoru-text-muted hover:text-white transition-colors"
        >
          <ArrowUpRight size={12} /> View site
        </Link>
        <button
          onClick={handleSignOut}
          className="flex items-center gap-2 text-xs text-yoru-text-muted hover:text-yoru-pink transition-colors"
        >
          <LogOut size={12} /> Sign out
        </button>
      </div>
    </aside>
  )

  return (
    <div className="min-h-screen bg-yoru-black flex">
      {/* Desktop sidebar */}
      <div className="hidden lg:flex">
        <Sidebar />
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setSidebarOpen(false)} />
          <div className="relative z-10 w-56 h-full">
            <Sidebar />
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile top bar */}
        <div className="lg:hidden flex items-center gap-3 px-4 py-3 border-b border-yoru-border bg-yoru-charcoal">
          <button onClick={() => setSidebarOpen(true)} className="text-yoru-text-secondary hover:text-white">
            <Menu size={20} />
          </button>
          <span className="text-sm font-medium text-white">Admin Panel</span>
        </div>

        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  )
}

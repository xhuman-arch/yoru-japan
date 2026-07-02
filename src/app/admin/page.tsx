'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Package, Map, Users, BookOpen } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { formatPrice } from '@/lib/utils'
import { cn } from '@/lib/utils'

const STATUS_STYLES: Record<string, string> = {
  confirmed: 'text-green-400 bg-green-400/10',
  pending:   'text-amber-400 bg-amber-400/10',
  cancelled: 'text-red-400 bg-red-400/10',
  completed: 'text-blue-400 bg-blue-400/10',
}

interface Stats {
  totalRevenue:   number
  totalBookings:  number
  totalUsers:     number
  totalTours:     number
  recentBookings: any[]
}

export default function AdminOverviewPage() {
  const supabase = createClient()
  const [stats, setStats] = useState<Stats>({
    totalRevenue: 0, totalBookings: 0, totalUsers: 0, totalTours: 0, recentBookings: [],
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchStats() {
      const [bookingsRes, usersRes, toursRes, recentRes] = await Promise.all([
        supabase.from('bookings').select('total_price, status'),
        supabase.from('users').select('id', { count: 'exact', head: true }),
        supabase.from('tours').select('id', { count: 'exact', head: true }),
        supabase.from('bookings')
          .select('*, tour:tours(title), user:users(full_name)')
          .order('created_at', { ascending: false })
          .limit(8),
      ])
      const bookings = bookingsRes.data ?? []
      const totalRevenue = bookings
        .filter(b => b.status !== 'cancelled' && b.status !== 'refunded')
        .reduce((sum, b) => sum + (b.total_price ?? 0), 0)
      setStats({
        totalRevenue,
        totalBookings:  bookings.length,
        totalUsers:     usersRes.count ?? 0,
        totalTours:     toursRes.count ?? 0,
        recentBookings: recentRes.data ?? [],
      })
      setLoading(false)
    }
    fetchStats()
  }, [])

  const ANALYTICS = [
    { label: 'Total Revenue',    value: formatPrice(stats.totalRevenue),  icon: '💰', color: 'text-yoru-blue',   href: '/admin/bookings' },
    { label: 'Total Bookings',   value: stats.totalBookings.toString(),   icon: '📋', color: 'text-yoru-purple', href: '/admin/bookings' },
    { label: 'Registered Users', value: stats.totalUsers.toString(),      icon: '👥', color: 'text-yoru-pink',   href: '/admin/users' },
    { label: 'Active Tours',     value: stats.totalTours.toString(),      icon: '⛩️', color: 'text-amber-400',   href: '/admin/tours' },
  ]

  return (
    <div className="p-6 lg:p-8 max-w-7xl">
      <div className="mb-8">
        <h1 className="font-display text-2xl text-white">Overview</h1>
        <p className="text-xs text-yoru-text-muted mt-0.5">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {ANALYTICS.map((card, i) => (
          <motion.div key={card.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
            <Link href={card.href} className="block glass border border-yoru-border rounded-xl p-5 hover:border-yoru-blue/30 transition-all group">
              <div className="flex items-start justify-between mb-3">
                <span className="text-2xl">{card.icon}</span>
                <ArrowRight size={12} className="text-yoru-text-muted group-hover:text-yoru-blue transition-colors" />
              </div>
              {loading ? <div className="h-7 w-20 shimmer rounded mb-1" /> : <p className={cn('font-display text-2xl', card.color)}>{card.value}</p>}
              <p className="text-xs text-yoru-text-muted mt-1">{card.label}</p>
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
        {[
          { href: '/admin/tours/new',        label: '+ New Tour',        icon: Package },
          { href: '/admin/destinations/new', label: '+ New Destination', icon: Map },
          { href: '/admin/users',            label: 'View Users',        icon: Users },
          { href: '/admin/bookings',         label: 'All Bookings',      icon: BookOpen },
        ].map(item => {
          const Icon = item.icon
          return (
            <Link key={item.href} href={item.href} className="flex items-center gap-2 px-4 py-3 rounded-xl glass border border-yoru-border text-sm text-yoru-text-secondary hover:text-white hover:border-yoru-blue/30 transition-all">
              <Icon size={13} />{item.label}
            </Link>
          )
        })}
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-medium text-white text-sm">Recent Bookings</h2>
          <Link href="/admin/bookings" className="text-xs text-yoru-blue hover:text-yoru-cyan transition-colors flex items-center gap-1">View all <ArrowRight size={11} /></Link>
        </div>
        <div className="glass border border-yoru-border rounded-xl overflow-hidden">
          {loading ? (
            <div className="p-6 space-y-3">{Array.from({ length: 5 }).map((_, i) => <div key={i} className="h-10 shimmer rounded" />)}</div>
          ) : stats.recentBookings.length === 0 ? (
            <div className="p-12 text-center"><p className="text-yoru-text-muted text-sm">No bookings yet</p></div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-yoru-border text-[10px] text-yoru-text-muted uppercase tracking-widest">
                    <th className="text-left p-4">Ref</th><th className="text-left p-4">Customer</th>
                    <th className="text-left p-4 hidden md:table-cell">Tour</th>
                    <th className="text-right p-4">Amount</th><th className="text-left p-4">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.recentBookings.map((b, i) => (
                    <tr key={b.id} className="border-b border-yoru-border last:border-none hover:bg-yoru-muted/20 transition-colors">
                      <td className="p-4 font-mono text-xs text-yoru-blue">{b.booking_reference}</td>
                      <td className="p-4 text-white text-xs">{b.user?.full_name ?? '—'}</td>
                      <td className="p-4 text-yoru-text-secondary text-xs hidden md:table-cell">{b.tour?.title ?? '—'}</td>
                      <td className="p-4 text-right text-white text-xs">{formatPrice(b.total_price)}</td>
                      <td className="p-4"><span className={cn('px-2.5 py-1 rounded-full text-[10px] capitalize', STATUS_STYLES[b.status] ?? 'text-white')}>{b.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

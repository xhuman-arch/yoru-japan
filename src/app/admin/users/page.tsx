'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Eye, Shield, ShieldOff, Check, AlertCircle, X } from 'lucide-react'
import { formatDate } from '@/lib/utils'
import { cn } from '@/lib/utils'
import type { User } from '@/types'

export default function AdminUsersPage() {
  const [users,   setUsers]   = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [search,  setSearch]  = useState('')
  const [selected,setSelected]= useState<User | null>(null)
  const [toast,   setToast]   = useState<{ msg: string; type: 'success' | 'error' } | null>(null)

  const showToast = (msg: string, type: 'success' | 'error' = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3000)
  }

  useEffect(() => {
    async function load() {
      try {
        const response = await fetch('/api/admin/users')
        const result = await response.json()
        if (!response.ok) throw new Error(result.error ?? 'Could not load users')
        setUsers((result.users as User[]) ?? [])
      } catch (error) {
        showToast(error instanceof Error ? error.message : 'Could not load users', 'error')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  async function toggleAdmin(_user: User) {
    showToast('Roles must be changed through trusted Supabase Auth app metadata.', 'error')
  }

  const filtered = users.filter(u =>
    u.full_name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="p-6 lg:p-8 max-w-7xl">
      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            className={cn('fixed top-6 right-6 z-[100] flex items-center gap-2 px-4 py-3 rounded-xl text-sm shadow-lg',
              toast.type === 'success' ? 'bg-green-500/20 border border-green-500/30 text-green-400' : 'bg-yoru-pink/20 border border-yoru-pink/30 text-yoru-pink'
            )}>
            {toast.type === 'success' ? <Check size={14} /> : <AlertCircle size={14} />}
            {toast.msg}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-2xl text-white">Users</h1>
          <p className="text-xs text-yoru-text-muted mt-0.5">{users.length} registered</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative mb-6 max-w-sm">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-yoru-text-muted" />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name or email…"
          className="w-full pl-9 pr-4 py-2.5 rounded-xl glass border border-yoru-border bg-transparent text-white text-sm placeholder:text-yoru-text-muted focus:outline-none focus:border-yoru-blue/50"
        />
      </div>

      {/* Table */}
      <div className="glass border border-yoru-border rounded-xl overflow-hidden">
        {loading ? (
          <div className="p-6 space-y-3">{Array.from({ length: 6 }).map((_, i) => <div key={i} className="h-12 shimmer rounded" />)}</div>
        ) : filtered.length === 0 ? (
          <div className="p-16 text-center"><p className="text-yoru-text-muted text-sm">No users found</p></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-yoru-border text-[10px] text-yoru-text-muted uppercase tracking-widest">
                  <th className="text-left p-4">User</th>
                  <th className="text-left p-4 hidden md:table-cell">Email</th>
                  <th className="text-left p-4 hidden lg:table-cell">Joined</th>
                  <th className="text-center p-4">Role</th>
                  <th className="text-right p-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(user => (
                  <tr key={user.id} className="border-b border-yoru-border last:border-none hover:bg-yoru-muted/20 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-yoru-blue to-yoru-purple flex items-center justify-center text-yoru-black text-xs font-medium flex-shrink-0">
                          {user.full_name.charAt(0).toUpperCase()}
                        </div>
                        <p className="text-white text-xs font-medium">{user.full_name}</p>
                      </div>
                    </td>
                    <td className="p-4 text-yoru-text-secondary text-xs hidden md:table-cell">{user.email}</td>
                    <td className="p-4 text-yoru-text-secondary text-xs hidden lg:table-cell">
                      {formatDate(user.created_at)}
                    </td>
                    <td className="p-4 text-center">
                      <span className={cn('px-2.5 py-1 rounded-full text-[10px] capitalize',
                        user.role === 'admin'
                          ? 'text-yoru-purple bg-yoru-purple/10 border border-yoru-purple/20'
                          : 'text-yoru-text-muted bg-yoru-muted/30'
                      )}>
                        {user.role}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => setSelected(user)}
                          className="p-1.5 rounded hover:bg-yoru-muted/40 text-yoru-text-muted hover:text-yoru-blue transition-all">
                          <Eye size={13} />
                        </button>
                        <button onClick={() => toggleAdmin(user)}
                          className={cn('p-1.5 rounded transition-all',
                            user.role === 'admin'
                              ? 'hover:bg-yoru-muted/40 text-yoru-purple hover:text-yoru-pink'
                              : 'hover:bg-yoru-muted/40 text-yoru-text-muted hover:text-yoru-purple'
                          )}
                          title={user.role === 'admin' ? 'Remove admin' : 'Make admin'}
                        >
                          {user.role === 'admin' ? <ShieldOff size={13} /> : <Shield size={13} />}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* User detail drawer */}
      <AnimatePresence>
        {selected && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-start justify-end bg-black/60"
            onClick={() => setSelected(null)}>
            <motion.div
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="relative h-full w-full max-w-sm bg-yoru-charcoal border-l border-yoru-border overflow-y-auto"
              onClick={e => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-display text-xl text-white">User Detail</h2>
                  <button onClick={() => setSelected(null)} className="text-yoru-text-muted hover:text-white transition-colors"><X size={18} /></button>
                </div>

                {/* Avatar */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-yoru-blue to-yoru-purple flex items-center justify-center text-yoru-black text-2xl font-medium">
                    {selected.full_name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-white font-medium">{selected.full_name}</p>
                    <span className={cn('px-2 py-0.5 rounded-full text-[10px] capitalize mt-1 inline-block',
                      selected.role === 'admin' ? 'text-yoru-purple bg-yoru-purple/10' : 'text-yoru-text-muted bg-yoru-muted/30'
                    )}>
                      {selected.role}
                    </span>
                  </div>
                </div>

                <div className="glass border border-yoru-border rounded-xl p-4 space-y-3">
                  {[
                    { label: 'Email',       value: selected.email },
                    { label: 'Phone',       value: selected.phone ?? '—' },
                    { label: 'Nationality', value: selected.nationality ?? '—' },
                    { label: 'Joined',      value: formatDate(selected.created_at) },
                  ].map(row => (
                    <div key={row.label} className="flex justify-between">
                      <span className="text-xs text-yoru-text-muted">{row.label}</span>
                      <span className="text-xs text-white">{row.value}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => toggleAdmin(selected)}
                  className={cn(
                    'w-full mt-4 py-3 rounded-xl text-sm transition-all border',
                    selected.role === 'admin'
                      ? 'bg-yoru-pink/10 border-yoru-pink/30 text-yoru-pink hover:bg-yoru-pink/20'
                      : 'bg-yoru-purple/10 border-yoru-purple/30 text-yoru-purple hover:bg-yoru-purple/20'
                  )}
                >
                  {selected.role === 'admin' ? 'Remove Admin Role' : 'Make Admin'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

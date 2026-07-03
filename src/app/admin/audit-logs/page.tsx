'use client'

import { useEffect, useState } from 'react'
import { ClipboardList } from 'lucide-react'

export default function AdminAuditLogsPage() {
  const [logs, setLogs] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function load() {
      try {
        const response = await fetch('/api/admin/audit-logs')
        const result = await response.json()
        if (!response.ok) throw new Error(result.error ?? 'Could not load audit logs')
        setLogs(result.logs ?? [])
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Could not load audit logs')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  return (
    <div className="p-6 lg:p-8 max-w-7xl">
      <div className="mb-8">
        <h1 className="font-display text-2xl text-white flex items-center gap-2"><ClipboardList size={20} /> Audit Logs</h1>
        <p className="text-xs text-yoru-text-muted mt-0.5">Last 100 admin actions</p>
      </div>

      <div className="glass border border-yoru-border rounded-xl overflow-hidden">
        {loading ? (
          <div className="p-6 space-y-3">{Array.from({ length: 6 }).map((_, i) => <div key={i} className="h-12 shimmer rounded" />)}</div>
        ) : error ? (
          <div className="p-8 text-yoru-pink text-sm">{error}</div>
        ) : logs.length === 0 ? (
          <div className="p-16 text-center text-yoru-text-muted text-sm">No audit logs yet</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-yoru-border text-[10px] text-yoru-text-muted uppercase tracking-widest">
                  <th className="text-left p-4">Time</th><th className="text-left p-4">Admin</th><th className="text-left p-4">Action</th><th className="text-left p-4">Entity</th><th className="text-left p-4">Metadata</th>
                </tr>
              </thead>
              <tbody>
                {logs.map(log => (
                  <tr key={log.id} className="border-b border-yoru-border last:border-none hover:bg-yoru-muted/20">
                    <td className="p-4 text-xs text-yoru-text-secondary">{new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(log.created_at))}</td>
                    <td className="p-4 text-xs text-white font-mono">{log.admin_user_id ?? 'Admin'}</td>
                    <td className="p-4 text-xs text-yoru-blue font-mono">{log.action}</td>
                    <td className="p-4 text-xs text-yoru-text-secondary">{log.entity_type}<br/><span className="font-mono text-[10px]">{log.entity_id ?? ''}</span></td>
                    <td className="p-4 text-[10px] text-yoru-text-muted font-mono max-w-xs truncate">{JSON.stringify(log.metadata ?? {})}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

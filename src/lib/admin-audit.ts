import 'server-only'
import type { SupabaseClient } from '@supabase/supabase-js'

interface AuditInput {
  adminId: string
  action: string
  entityType: string
  entityId?: string | null
  metadata?: Record<string, unknown>
}

export async function writeAdminAuditLog(admin: SupabaseClient, input: AuditInput) {
  try {
    await admin.from('admin_audit_logs').insert({
      admin_user_id: input.adminId,
      action: input.action,
      entity_type: input.entityType,
      entity_id: input.entityId ?? null,
      metadata: input.metadata ?? {},
    })
  } catch (error) {
    console.error('Admin audit log failed', error)
  }
}

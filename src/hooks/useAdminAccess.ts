'use client'

import { useEffect, useState } from 'react'

export function useAdminAccess() {
  const [readOnly, setReadOnly] = useState(false)
  const [email, setEmail] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    fetch('/api/admin/access')
      .then(response => response.json())
      .then(result => {
        if (!active) return
        setReadOnly(Boolean(result.readOnly))
        setEmail(result.email ?? null)
      })
      .catch(() => {
        if (active) setReadOnly(false)
      })

    return () => { active = false }
  }, [])

  return { readOnly, email }
}

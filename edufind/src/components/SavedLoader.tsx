'use client'

import { useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useSavedStore } from '../store/savedStore'

export function SavedLoader() {
  const { status } = useSession()
  const loadFromDB = useSavedStore(s => s.loadFromDB)

  useEffect(() => {
    if (status !== 'authenticated') return
    fetch('/api/saved')
      .then(r => (r.ok ? r.json() : null))
      .then(d => { if (d?.saved) loadFromDB(d.saved) })
      .catch(() => {})
  }, [status, loadFromDB])

  return null
}
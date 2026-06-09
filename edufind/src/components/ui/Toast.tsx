'use client'
import { useToastStore } from '../../hooks/useToast'

const ICONS: Record<string, string> = {
  success: '✅', info: 'ℹ️', warning: '⚠️', error: '❌',
}

export function Toast() {
  const { msg, type, visible } = useToastStore()
  if (!visible) return null
  return (
    <div
      className="toast-enter"
      style={{
        position: 'fixed', bottom: 24, right: 24, zIndex: 9999,
        display: 'flex', alignItems: 'center', gap: 12,
        padding: '12px 20px', borderRadius: 12,
        background: '#111827', color: 'white',
        fontSize: 14, fontWeight: 500,
        boxShadow: '0 10px 30px rgba(0,0,0,.2)',
      }}>
      <span>{ICONS[type]}</span>
      <span>{msg}</span>
    </div>
  )
}
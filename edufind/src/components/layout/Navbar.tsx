'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useSession, signOut } from 'next-auth/react'
import { useState } from 'react'
import { useCompareStore } from '../../store/compareStore'
import { useSavedStore } from '../../store/savedStore'
import { AuthModal } from '../../components/auth/AuthModal'

const links = [
  { href: '/colleges',    label: 'Colleges' },
  { href: '/compare',     label: 'Compare',     badge: 'compare' },
  { href: '/predictor',   label: 'Predictor' },
  { href: '/discussions', label: 'Discussions' },
  { href: '/saved',       label: 'Saved',       badge: 'saved' },
]

export default function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const { data: session } = useSession()
  const { compareList } = useCompareStore()
  const { saved } = useSavedStore()
  const [authOpen, setAuthOpen] = useState(false)
  const [showMenu, setShowMenu] = useState(false)

  const counts: Record<string, number> = {
    compare: compareList.length,
    saved: saved.size,
  }

  const initials = session?.user?.name
    ? session.user.name.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2)
    : '?'

  return (
    <>
      <nav style={{
        position: 'sticky', top: 0, zIndex: 50,
        height: 64, background: 'white',
        borderBottom: '1px solid #E5E7EB',
        display: 'flex', alignItems: 'center',
        padding: '0 2rem', gap: '2rem',
        boxShadow: '0 1px 3px rgba(0,0,0,.06)',
      }}>
        {/* Logo */}
        <Link href="/colleges" style={{
          display: 'flex', alignItems: 'center', gap: 10,
          textDecoration: 'none', whiteSpace: 'nowrap',
          fontFamily: "'DM Serif Display', serif",
          fontSize: 22, color: '#1A56DB',
        }}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
            <path d="M12 3L2 9l10 6 10-6-10-6z" fill="#1A56DB"/>
            <path d="M2 15l10 6 10-6" stroke="#1A56DB" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          Edu<span style={{ color: '#1F2937' }}>Find</span>
        </Link>

        {/* Nav links */}
        <div style={{ display: 'flex', gap: 2, flex: 1 }}>
          {links.map(({ href, label, badge }) => {
            const active = pathname === href || pathname.startsWith(href + '/')
            const count = badge ? counts[badge] : 0
            return (
              <Link key={href} href={href} style={{
                textDecoration: 'none',
                display: 'inline-flex', alignItems: 'center', gap: 4,
                padding: '7px 15px', borderRadius: 10,
                fontSize: 14, fontWeight: 500,
                color: active ? '#1A56DB' : '#6B7280',
                background: active ? '#EBF2FF' : 'transparent',
                transition: 'all 0.15s',
              }}>
                {label}
                {count > 0 && (
                  <span style={{
                    background: '#1A56DB', color: 'white',
                    borderRadius: 99, padding: '1px 7px',
                    fontSize: 11, fontWeight: 600,
                  }}>
                    {count}
                  </span>
                )}
              </Link>
            )
          })}
        </div>

        {/* Right side */}
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          {session?.user ? (
            // Logged in — avatar + dropdown
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setShowMenu(m => !m)}
                style={{
                  width: 38, height: 38, borderRadius: '50%',
                  background: '#1A56DB', color: 'white',
                  border: 'none', fontSize: 13, fontWeight: 700,
                  cursor: 'pointer', fontFamily: 'inherit',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}
              >
                {initials}
              </button>

              {showMenu && (
                <div style={{
                  position: 'absolute', top: '110%', right: 0,
                  background: 'white', border: '1px solid #E5E7EB',
                  borderRadius: 14, minWidth: 200,
                  boxShadow: '0 8px 24px rgba(0,0,0,.12)',
                  zIndex: 100, overflow: 'hidden',
                }}>
                  <div style={{ padding: '14px 16px', borderBottom: '1px solid #F3F4F6' }}>
                    <div style={{ fontSize: 14, fontWeight: 600, color: '#111827' }}>
                      {session.user.name}
                    </div>
                    <div style={{ fontSize: 12, color: '#9CA3AF', marginTop: 2 }}>
                      {session.user.email}
                    </div>
                  </div>
                  {[
                    { label: '🔖 Saved colleges', href: '/saved' },
                    { label: '⚖️ Compare',         href: '/compare' },
                  ].map(item => (
                    <div
                      key={item.href}
                      onClick={() => { router.push(item.href); setShowMenu(false) }}
                      style={{
                        padding: '11px 16px', fontSize: 14,
                        color: '#374151', cursor: 'pointer',
                        borderBottom: '1px solid #F3F4F6',
                      }}
                      onMouseEnter={e => (e.currentTarget.style.background = '#F9FAFB')}
                      onMouseLeave={e => (e.currentTarget.style.background = 'white')}
                    >
                      {item.label}
                    </div>
                  ))}
                  <div
                    onClick={() => { signOut({ callbackUrl: '/colleges' }); setShowMenu(false) }}
                    style={{
                      padding: '11px 16px', fontSize: 14,
                      color: '#C81E1E', cursor: 'pointer',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.background = '#FDE8E8')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'white')}
                  >
                    🚪 Sign out
                  </div>
                </div>
              )}
            </div>
          ) : (
            // Not logged in — open modal
            <>
              <button
                onClick={() => setAuthOpen(true)}
                style={{
                  padding: '7px 18px', borderRadius: 10,
                  border: '1.5px solid #E5E7EB', background: 'white',
                  fontSize: 14, fontWeight: 500, color: '#374151',
                  cursor: 'pointer', fontFamily: 'inherit',
                }}
              >
                Log in
              </button>
              <button
                onClick={() => setAuthOpen(true)}
                style={{
                  padding: '7px 18px', borderRadius: 10,
                  background: '#1A56DB', color: 'white',
                  border: 'none', fontSize: 14, fontWeight: 500,
                  cursor: 'pointer', fontFamily: 'inherit',
                }}
              >
                Sign up free
              </button>
            </>
          )}
        </div>
      </nav>

      {/* Auth modal — renders on top of current page */}
      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </>
  )
}
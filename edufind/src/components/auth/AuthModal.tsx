'use client'

import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'

interface AuthModalProps {
  open: boolean
  onClose: () => void
}

export function AuthModal({ open, onClose }: AuthModalProps) {
  const [tab, setTab] = useState<'login' | 'signup'>('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  if (!open) return null

  const reset = () => {
    setName(''); setEmail(''); setPassword(''); setError('')
  }

  const handleLogin = async () => {
    if (!email || !password) { setError('Please fill in all fields'); return }
    setError(''); setLoading(true)
    const res = await signIn('credentials', { email, password, redirect: false })
    setLoading(false)
    if (res?.error) {
      setError('Invalid email or password')
    } else {
      onClose(); reset()
      router.refresh()
    }
  }

  const handleSignup = async () => {
    if (!name.trim()) { setError('Please enter your full name'); return }
    if (!email.trim()) { setError('Please enter your email'); return }
    if (password.length < 8) { setError('Password must be at least 8 characters'); return }
    setError(''); setLoading(true)

    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    })
    const data = await res.json()
    if (!res.ok) { setError(data.error || 'Something went wrong'); setLoading(false); return }

    const loginRes = await signIn('credentials', { email, password, redirect: false })
    setLoading(false)
    if (loginRes?.error) {
      setError('Account created! Please log in.')
      setTab('login')
    } else {
      onClose(); reset()
      router.refresh()
    }
  }

  const inputStyle: React.CSSProperties = {
    width: '100%', padding: '12px 16px',
    border: '1.5px solid #E5E7EB', borderRadius: 12,
    fontSize: 14, fontFamily: 'inherit', color: '#374151',
    outline: 'none', background: 'white',
  }

  return (
    // Dark overlay — clicking outside closes modal
    <div
      onClick={e => { if (e.target === e.currentTarget) { onClose(); reset() } }}
      style={{
        position: 'fixed', inset: 0, zIndex: 200,
        background: 'rgba(0,0,0,0.5)',
        display: 'flex', alignItems: 'center',
        justifyContent: 'center', padding: '1rem',
        backdropFilter: 'blur(2px)',
      }}
    >
      {/* Modal card */}
      <div style={{
        width: '100%', maxWidth: 440,
        background: 'white', borderRadius: 24,
        padding: '2.5rem',
        boxShadow: '0 20px 60px rgba(0,0,0,.25)',
        border: '1px solid #E5E7EB',
        position: 'relative',
      }}>
        {/* Close button */}
        <button
          onClick={() => { onClose(); reset() }}
          style={{
            position: 'absolute', top: 16, right: 16,
            background: '#F3F4F6', border: 'none',
            borderRadius: '50%', width: 32, height: 32,
            fontSize: 16, cursor: 'pointer', color: '#6B7280',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          ✕
        </button>

        {/* Logo + title */}
        <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
          <div style={{ fontSize: 44, marginBottom: 10 }}>🎓</div>
          <h2 style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: 26, fontWeight: 400, color: '#111827',
          }}>
            {tab === 'login' ? 'Welcome back' : 'Join EduFind'}
          </h2>
          <p style={{ color: '#6B7280', fontSize: 13, marginTop: 6, lineHeight: 1.6 }}>
            {tab === 'login'
              ? 'Log in to your EduFind account'
              : 'Save colleges, track applications, and get personalised recommendations'}
          </p>
        </div>

        {/* Tab switcher */}
        <div style={{
          display: 'flex', background: '#F3F4F6',
          borderRadius: 12, padding: 4, marginBottom: '1.5rem',
        }}>
          {(['login', 'signup'] as const).map(t => (
            <button
              key={t}
              onClick={() => { setTab(t); setError('') }}
              style={{
                flex: 1, padding: '9px 0', borderRadius: 9,
                fontSize: 14, fontWeight: 500,
                cursor: 'pointer', border: 'none',
                fontFamily: 'inherit',
                background: tab === t ? 'white' : 'transparent',
                color: tab === t ? '#111827' : '#6B7280',
                boxShadow: tab === t ? '0 1px 4px rgba(0,0,0,.1)' : 'none',
                transition: 'all 0.15s',
              }}
            >
              {t === 'login' ? 'Log in' : 'Sign up'}
            </button>
          ))}
        </div>

        {/* Error */}
        {error && (
          <div style={{
            background: '#FDE8E8', color: '#C81E1E',
            padding: '10px 14px', borderRadius: 10,
            fontSize: 13, marginBottom: 14,
            border: '1px solid #FCA5A5',
          }}>
            ⚠️ {error}
          </div>
        )}

        {/* Fields */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <input
            type="email" value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="Email address"
            style={inputStyle}
            onFocus={e => (e.target.style.borderColor = '#1A56DB')}
            onBlur={e => (e.target.style.borderColor = '#E5E7EB')}
          />
          <input
            type="password" value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Password"
            style={inputStyle}
            onFocus={e => (e.target.style.borderColor = '#1A56DB')}
            onBlur={e => (e.target.style.borderColor = '#E5E7EB')}
            onKeyDown={e => e.key === 'Enter' && (tab === 'login' ? handleLogin() : handleSignup())}
          />
          {tab === 'signup' && (
            <input
              type="text" value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Full name"
              style={inputStyle}
              onFocus={e => (e.target.style.borderColor = '#1A56DB')}
              onBlur={e => (e.target.style.borderColor = '#E5E7EB')}
            />
          )}

          <button
            onClick={tab === 'login' ? handleLogin : handleSignup}
            disabled={loading}
            style={{
              width: '100%', padding: '13px',
              background: loading ? '#93C5FD' : '#1A56DB',
              color: 'white', border: 'none', borderRadius: 12,
              fontSize: 15, fontWeight: 600,
              cursor: loading ? 'not-allowed' : 'pointer',
              fontFamily: 'inherit', marginTop: 4,
              transition: 'background 0.15s',
            }}
          >
            {loading ? 'Please wait…' : 'Continue'}
          </button>
        </div>

        {/* Divider */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '20px 0' }}>
          <div style={{ flex: 1, height: 1, background: '#E5E7EB' }} />
          <span style={{ fontSize: 13, color: '#9CA3AF' }}>or</span>
          <div style={{ flex: 1, height: 1, background: '#E5E7EB' }} />
        </div>

        {/* Google */}
        <button
          onClick={() => signIn('google', { callbackUrl: '/colleges' })}
          style={{
            width: '100%', padding: '12px',
            background: 'white', color: '#374151',
            border: '1.5px solid #E5E7EB', borderRadius: 12,
            fontSize: 14, fontWeight: 500, cursor: 'pointer',
            fontFamily: 'inherit',
            display: 'flex', alignItems: 'center',
            justifyContent: 'center', gap: 10,
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          Continue with Google
        </button>
      </div>
    </div>
  )
}
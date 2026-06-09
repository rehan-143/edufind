'use client';
import { useState } from 'react';

export function LoginForm() {
  const [tab, setTab] = useState<'login' | 'signup'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="w-full max-w-md bg-white rounded-2xl p-8 mx-4" style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.2)' }}>
      {/* Icon */}
      <div className="text-center mb-6">
        <div style={{ fontSize: 48, marginBottom: 8 }}>🎓</div>
        <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 26, fontWeight: 700 }}>
          {tab === 'login' ? 'Welcome back' : 'Join EduFind'}
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          {tab === 'login'
            ? 'Log in to your EduFind account'
            : 'Save colleges, track applications, and get personalised recommendations'}
        </p>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', background: '#F3F4F6', borderRadius: 12, padding: 4, marginBottom: 24 }}>
        {(['login', 'signup'] as const).map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            flex: 1, padding: '8px 0', borderRadius: 10, border: 'none',
            fontSize: 14, fontWeight: 600, cursor: 'pointer',
            background: tab === t ? 'white' : 'transparent',
            color: tab === t ? '#111827' : '#6B7280',
            boxShadow: tab === t ? '0 1px 4px rgba(0,0,0,0.1)' : 'none',
            transition: 'all 0.2s',
          }}>
            {t === 'login' ? 'Log in' : 'Sign up'}
          </button>
        ))}
      </div>

      {/* Fields */}
      <div className="flex flex-col gap-3">
        {tab === 'signup' && (
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Full name"
            className="w-full px-4 py-3 rounded-xl text-sm focus:outline-none"
            style={{ background: '#F9FAFB', border: '1.5px solid #E5E7EB' }}
          />
        )}
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="Email address"
          className="w-full px-4 py-3 rounded-xl text-sm focus:outline-none"
          style={{ background: '#F9FAFB', border: '1.5px solid #E5E7EB' }}
        />
        <input
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="Password"
          className="w-full px-4 py-3 rounded-xl text-sm focus:outline-none"
          style={{ background: '#F9FAFB', border: '1.5px solid #E5E7EB' }}
        />

        <button
          className="w-full py-3 rounded-xl text-sm font-semibold text-white cursor-pointer hover:opacity-90 mt-1"
          style={{ background: '#1A56DB', border: 'none' }}
        >
          Continue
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
        className="w-full py-3 rounded-xl text-sm font-semibold cursor-pointer hover:bg-gray-50"
        style={{ border: '1.5px solid #E5E7EB', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}
      >
        <svg width="18" height="18" viewBox="0 0 48 48">
          <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
          <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
          <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
          <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.31-8.16 2.31-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
        </svg>
        Continue with Google
      </button>
    </div>
  );
}
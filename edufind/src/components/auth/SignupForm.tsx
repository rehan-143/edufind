'use client';
import { useState } from 'react';
import Link from 'next/link';

export function SignupForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="w-full max-w-md bg-white rounded-3xl p-10 border border-gray-200 mx-auto" style={{ boxShadow: 'var(--shadow-lg)' }}>
      <div className="text-center mb-8">
        <div style={{ fontSize: 40, marginBottom: 8 }}>🎓</div>
        <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 28 }}>Join EduFind</h2>
        <p className="text-sm text-gray-500 mt-1">Save colleges and get personalised results</p>
      </div>
      <div className="flex flex-col gap-4">
        {[
          { label: 'Full name', val: name, set: setName, type: 'text', ph: 'Rahul Kumar' },
          { label: 'Email', val: email, set: setEmail, type: 'email', ph: 'you@example.com' },
          { label: 'Password', val: password, set: setPassword, type: 'password', ph: 'Min 8 characters' },
        ].map(({ label, val, set, type, ph }) => (
          <div key={label}>
            <label className="block text-sm font-semibold text-gray-700 mb-2">{label}</label>
            <input type={type} value={val} onChange={e => set(e.target.value)} placeholder={ph}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500" style={{ fontFamily: 'inherit' }} />
          </div>
        ))}
        <button className="w-full py-3 rounded-xl text-sm font-semibold text-white cursor-pointer hover:opacity-90"
          style={{ background: '#1A56DB', border: 'none' }}>Create account</button>
      </div>
      <p className="text-center text-sm text-gray-500 mt-6">
        Already have an account? <Link href="/auth/login" style={{ color: '#1A56DB', fontWeight: 500 }}>Log in</Link>
      </p>
    </div>
  );
}
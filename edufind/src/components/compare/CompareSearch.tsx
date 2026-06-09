'use client';
import { useState } from 'react';
import { colleges } from '../../data/colleges';
import { College } from '../../types/college';

export function CompareSearch({ onAdd }: { onAdd: (c: College) => void }) {
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const matches = q ? colleges.filter(c => c.name.toLowerCase().includes(q.toLowerCase())).slice(0, 5) : [];

  return (
    <div className="relative max-w-lg">
      <input type="text" value={q}
        onChange={e => { setQ(e.target.value); setOpen(true); }}
        onFocus={() => setOpen(true)}
        placeholder="Add a college to compare…"
        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500"
        style={{ fontFamily: 'inherit' }} />
      {open && matches.length > 0 && (
        <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-xl mt-1 z-20 overflow-hidden"
          style={{ boxShadow: 'var(--shadow-md)' }}>
          {matches.map(c => (
            <div key={c.id} onClick={() => { onAdd(c); setQ(''); setOpen(false); }}
              className="flex items-center gap-3 px-4 py-2.5 text-sm cursor-pointer hover:bg-gray-50 border-b border-gray-100 last:border-b-0">
              <span>{c.emoji}</span>
              <span className="font-medium">{c.name}</span>
              <span className="ml-auto text-xs text-gray-400">{c.state}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
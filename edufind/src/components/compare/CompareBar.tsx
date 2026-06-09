'use client';
import { useRouter } from 'next/navigation';
import { useCompareStore } from '../../store/compareStore';

export function CompareBar() {
  const { compareList, clearCompare } = useCompareStore();
  const router = useRouter();
  if (!compareList.length) return null;
  return (
    <div className="fixed bottom-6 left-1/2 z-40 flex items-center gap-4 px-5 py-3 rounded-2xl text-white"
      style={{ transform: 'translateX(-50%)', background: '#111827', boxShadow: 'var(--shadow-lg)' }}>
      <span className="text-sm" style={{ color: 'rgba(255,255,255,0.7)' }}>Comparing</span>
      <div className="flex gap-2">
        {compareList.map(c => (
          <span key={c.id} className="px-3 py-1 rounded-full text-sm" style={{ background: 'rgba(255,255,255,0.15)' }}>
            {c.emoji} {c.name}
          </span>
        ))}
      </div>
      <button onClick={() => router.push('/compare')}
        className="px-4 py-2 rounded-xl text-sm font-semibold text-white cursor-pointer hover:opacity-90"
        style={{ background: '#1A56DB', border: 'none' }}>View comparison</button>
      <button onClick={clearCompare} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.6)', cursor: 'pointer', fontSize: 16 }}>✕</button>
    </div>
  );
}
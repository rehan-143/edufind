'use client';
import { useRouter } from 'next/navigation';
import { College } from '../../types/college';
import { useSavedStore } from '../../store/savedStore';
import { useCompare } from '../../hooks/useCompare';
import { Badge } from '../../components/ui/Badge';

export function CollegeDetailHero({ college }: { college: College }) {
  const router = useRouter();
  const { toggleSave, isSaved } = useSavedStore();
  const { safeToggle } = useCompare();
  const saved = isSaved(college.id);

  return (
    <div className="h-40 relative flex items-end px-8 pb-6"
      style={{ background: `linear-gradient(135deg, ${college.bg}, ${college.bg}aa)` }}>
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 30%, rgba(0,0,0,0.55) 100%)' }} />
      <div className="relative z-10 flex items-end gap-5 w-full">
        <div className="w-18 h-18 rounded-2xl bg-white border-4 border-white flex items-center justify-center"
          style={{ width: 72, height: 72, boxShadow: 'var(--shadow-md)' }}>
          <span style={{ fontSize: 30 }}>{college.emoji}</span>
        </div>
        <div>
          <h1 className="text-3xl text-white" style={{ fontFamily: "'DM Serif Display', serif" }}>{college.name}</h1>
          <p className="text-sm mt-0.5 flex items-center gap-2" style={{ color: 'rgba(255,255,255,0.8)' }}>
            📍 {college.location}, {college.state}
            <Badge type={college.type} />
          </p>
        </div>
        <div className="ml-auto flex gap-2 pb-1">
          <button onClick={() => toggleSave(college)}
            className="px-4 py-2 rounded-xl text-sm font-medium border cursor-pointer"
            style={{ background: saved ? 'white' : 'rgba(255,255,255,0.15)', color: saved ? '#1A56DB' : 'white', borderColor: 'rgba(255,255,255,0.3)' }}>
            {saved ? '✓ Saved' : '🔖 Save'}
          </button>
          <button onClick={() => safeToggle(college)}
            className="px-4 py-2 rounded-xl text-sm font-medium border cursor-pointer"
            style={{ background: 'rgba(255,255,255,0.15)', color: 'white', borderColor: 'rgba(255,255,255,0.3)' }}>
            ⚖️ Compare
          </button>
          <button onClick={() => router.back()}
            className="px-4 py-2 rounded-xl text-sm font-medium border cursor-pointer"
            style={{ background: 'rgba(255,255,255,0.15)', color: 'white', borderColor: 'rgba(255,255,255,0.3)' }}>
            ← Back
          </button>
        </div>
      </div>
    </div>
  );
}
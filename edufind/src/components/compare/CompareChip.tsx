import { College } from '../../types/college';

export function CompareChip({ college, onRemove }: { college: College; onRemove: () => void }) {
  return (
    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium"
      style={{ background: '#EBF2FF', color: '#1A56DB' }}>
      {college.emoji} {college.name}
      <button onClick={onRemove} style={{ background: 'none', border: 'none', color: '#1A56DB', fontSize: 16, lineHeight: 1, cursor: 'pointer' }}>×</button>
    </div>
  );
}
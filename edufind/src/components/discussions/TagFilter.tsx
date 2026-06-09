'use client';
import { QA_TAGS } from '../../lib/constants';

export function TagFilter({ active, onChange }: { active: string; onChange: (t: string) => void }) {
  return (
    <div className="flex gap-2 flex-wrap mb-6">
      {QA_TAGS.map(tag => (
        <button key={tag} onClick={() => onChange(tag)}
          className="px-4 py-2 rounded-full text-sm border cursor-pointer transition-all"
          style={{
            background: active === tag ? '#1A56DB' : 'white',
            color: active === tag ? 'white' : '#4B5563',
            borderColor: active === tag ? '#1A56DB' : '#E5E7EB',
            fontFamily: 'inherit',
          }}>
          {tag}
        </button>
      ))}
    </div>
  );
}
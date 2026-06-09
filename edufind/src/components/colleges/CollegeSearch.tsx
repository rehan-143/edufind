'use client';

interface CollegeSearchProps {
  value: string;
  onChange: (v: string) => void;
}

export function CollegeSearch({ value, onChange }: CollegeSearchProps) {
  return (
    <div className="relative max-w-xl mx-auto">
      <svg className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
        width="18" height="18" viewBox="0 0 24 24" fill="none"
        stroke="rgba(255,255,255,0.6)" strokeWidth="2">
        <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
      </svg>
      <input type="text" value={value}
        onChange={e => onChange(e.target.value)}
        placeholder="Search by college name, city, course…"
        className="w-full py-4 pl-12 pr-36 rounded-2xl text-white text-base focus:outline-none transition-all"
        style={{ border: '2px solid rgba(255,255,255,0.2)', background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(10px)', fontFamily: 'inherit' }}
      />
      <button className="absolute right-2 top-1/2 -translate-y-1/2 px-5 py-2 rounded-xl text-sm font-semibold"
        style={{ background: 'white', color: '#1A56DB', border: 'none', cursor: 'pointer' }}>
        Search
      </button>
    </div>
  );
}
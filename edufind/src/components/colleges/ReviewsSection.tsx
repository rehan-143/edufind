import { ReviewForm } from './ReviewForm';

const MOCK_REVIEWS = [
  { initials: 'AK', name: 'Aarav Kumar', degree: 'B.Tech CSE, 2023', rating: 5, bg: '#EBF2FF', color: '#1A56DB', text: 'Exceptional learning environment. The faculty is world-class and the placement cell is very proactive.' },
  { initials: 'PS', name: 'Priya Sharma', degree: 'M.Tech, 2024',     rating: 4, bg: '#FEF3C7', color: '#92400E', text: 'Great research opportunities and excellent peer group. The library and lab facilities are top-notch.' },
];

export function ReviewsSection({ collegeId }: { collegeId: number }) {
  return (
    <div>
      {MOCK_REVIEWS.map((r, i) => (
        <div key={i} className="bg-white border border-gray-200 rounded-2xl p-5 mb-3" style={{ boxShadow: 'var(--shadow-sm)' }}>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0"
              style={{ background: r.bg, color: r.color }}>{r.initials}</div>
            <div>
              <div className="text-sm font-semibold">{r.name}</div>
              <div className="text-xs text-gray-400">{r.degree} · <span style={{ color: '#F59E0B' }}>{'★'.repeat(r.rating)}</span></div>
            </div>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">{r.text}</p>
        </div>
      ))}
      <ReviewForm collegeId={collegeId} />
    </div>
  );
}
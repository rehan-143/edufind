'use client';
import { useState } from 'react';
import { useToast } from '../../hooks/useToast';

export function ReviewForm({ collegeId }: { collegeId: number }) {
  const [rating, setRating] = useState(0);
  const [text, setText] = useState('');
  const showToast = useToast();

  const submit = () => {
    if (!text.trim() || !rating) { showToast('Please add a rating and review text', 'warning'); return; }
    showToast('Review submitted! (Connect to POST /api/colleges/' + collegeId + '/reviews)', 'success');
    setText(''); setRating(0);
  };

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 mt-4" style={{ boxShadow: 'var(--shadow-sm)' }}>
      <h3 className="text-base font-semibold mb-4">Write a review</h3>
      <div className="flex gap-1 mb-4">
        {[1,2,3,4,5].map(n => (
          <span key={n} onClick={() => setRating(n)} className="text-2xl cursor-pointer"
            style={{ color: n <= rating ? '#F59E0B' : '#D1D5DB' }}>★</span>
        ))}
      </div>
      <textarea value={text} onChange={e => setText(e.target.value)}
        placeholder="Share your experience…" rows={4}
        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm resize-y focus:outline-none focus:border-blue-500"
        style={{ fontFamily: 'inherit', color: '#374151' }} />
      <div className="text-right mt-3">
        <button onClick={submit} className="px-5 py-2 rounded-xl text-sm font-semibold text-white cursor-pointer"
          style={{ background: '#1A56DB', border: 'none' }}>Submit review</button>
      </div>
    </div>
  );
}
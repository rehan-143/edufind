'use client';
import { useState } from 'react';
import { predictorData } from '../../data/predictor';
import { PredictorResult } from '../../types/predictor';
import { useToast } from '../../hooks/useToast';
import { EXAMS } from '../../lib/constants';

export function PredictorForm({ onResults }: { onResults: (r: PredictorResult[]) => void }) {
  const [exam, setExam] = useState('');
  const [rank, setRank] = useState('');
  const showToast = useToast();

  const run = () => {
    if (!exam || !rank || parseInt(rank) < 1) { showToast('Please fill in exam and rank', 'warning'); return; }
    onResults((predictorData[exam] ?? []).filter(d => parseInt(rank) <= d.max));
  };

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-8 mb-8" style={{ boxShadow: 'var(--shadow-sm)' }}>
      <div className="grid grid-cols-2 gap-5 mb-5">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Entrance Exam</label>
          <select value={exam} onChange={e => setExam(e.target.value)}
            className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 bg-white"
            style={{ fontFamily: 'inherit', color: '#374151' }}>
            <option value="">Select exam…</option>
            {EXAMS.map(e => <option key={e}>{e}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Your Rank</label>
          <input type="number" value={rank} min={1} onChange={e => setRank(e.target.value)}
            placeholder="e.g. 5000"
            className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500"
            style={{ fontFamily: 'inherit', color: '#374151' }} />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
          <select className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 bg-white"
            style={{ fontFamily: 'inherit', color: '#374151' }}>
            <option>General / OBC</option><option>SC</option><option>ST</option><option>EWS</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Preferred State</label>
          <select className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 bg-white"
            style={{ fontFamily: 'inherit', color: '#374151' }}>
            <option>Any state</option><option>Delhi</option><option>Maharashtra</option><option>Karnataka</option><option>Tamil Nadu</option>
          </select>
        </div>
      </div>
      <button onClick={run} className="w-full py-3 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-2 hover:opacity-90 cursor-pointer"
        style={{ background: '#1A56DB', border: 'none' }}>
        🔍 Predict My Colleges
      </button>
    </div>
  );
}
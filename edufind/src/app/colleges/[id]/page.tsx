'use client';
import { useState } from 'react';
import { useParams } from 'next/navigation';
import { colleges } from '../../../data/colleges';
import { iitCutoffs } from '../../../data/iitCutoffs';
import { CollegeDetailHero } from '../../../components/colleges/CollegeDetailHero';
import { CoursesTable } from '../../../components/colleges/CoursesTable';
import { PlacementCard } from '../../../components/colleges/PlacementCard';
import { ReviewsSection } from '../../../components/colleges/ReviewsSection';
import { CollegeStats } from '../../../components/colleges/CollegeStats';

const TABS = ['Overview', 'Courses', 'Cutoffs', 'Placements', 'Reviews'] as const;
const CATS = ['OPEN', 'EWS', 'OBC-NCL', 'SC', 'ST'] as const;

export default function CollegeDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [tab, setTab] = useState<typeof TABS[number]>('Overview');
  const [genderView, setGenderView] = useState<'Gender-Neutral' | 'Female-only'>('Gender-Neutral');
  const college = colleges.find(c => c.id === Number(id));
  if (!college) return <div className="p-8 text-center text-gray-500">College not found.</div>;
  const cutoffRows = Object.values(
    iitCutoffs
      .filter(c => c.collegeId === college.id && c.gender === 'Gender-Neutral')
      .reduce<Record<string, { branch: string; ranks: Record<string, number> }>>((acc, c) => {
        if (!acc[c.branch]) acc[c.branch] = { branch: c.branch, ranks: {} };
        acc[c.branch].ranks[c.category] = c.closeRank;
        return acc;
      }, {})
  ).sort((a, b) => (a.ranks.OPEN ?? 1e9) - (b.ranks.OPEN ?? 1e9));

  const femaleRows = Object.values(
    iitCutoffs
      .filter(c => c.collegeId === college.id && c.gender === 'Female-only')
      .reduce<Record<string, { branch: string; ranks: Record<string, number> }>>((acc, c) => {
        if (!acc[c.branch]) acc[c.branch] = { branch: c.branch, ranks: {} };
        acc[c.branch].ranks[c.category] = c.closeRank;
        return acc;
      }, {})
  ).sort((a, b) => (a.ranks.OPEN ?? 1e9) - (b.ranks.OPEN ?? 1e9));
  const tableRows = genderView === 'Female-only' ? femaleRows : cutoffRows;

  return (
    <div>
      <CollegeDetailHero college={college} />
      <div className="flex bg-white border-b border-gray-200 px-8 overflow-x-auto">
        {TABS.map(t => (
          <button key={t} onClick={() => setTab(t)}
            className="px-5 py-3.5 text-sm font-medium transition-all cursor-pointer"
            style={{ color: tab === t ? '#1A56DB' : '#6B7280', borderBottom: tab === t ? '2px solid #1A56DB' : '2px solid transparent', background: 'none', borderTop: 'none', borderLeft: 'none', borderRight: 'none', whiteSpace: 'nowrap', fontFamily: 'inherit' }}>
            {t}
          </button>
        ))}
      </div>
      <div className="p-8">
        {tab === 'Overview' && (
          <div className="grid grid-cols-3 gap-6">
            <div className="col-span-2 bg-white border border-gray-200 rounded-2xl p-6" style={{ boxShadow: 'var(--shadow-sm)' }}>
              <h3 className="text-base font-semibold text-gray-800 mb-4">About {college.name}</h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-5">{college.desc}</p>
              {[['Type', college.type], ['Location', `${college.location}, ${college.state}`], ['Annual fees (approx.)', `₹${college.fees}`], ['Placement rate (approx.)', `${college.placement}%`], ['Avg package (approx.)', college.avgPkg], ...(college.highestPkg ? [['Highest package', college.highestPkg]] : [])].map(([k, v]) => (
                <div key={k} className="flex justify-between py-2.5 border-b border-gray-100 text-sm last:border-b-0">
                  <span className="text-gray-500">{k}</span>
                  <span className="font-medium text-gray-800">{v}</span>
                </div>
              ))}
            </div>
            <CollegeStats stats={[
              { value: `${college.placement}%`, label: 'Placed' },
              { value: college.avgPkg, label: 'Avg LPA' },
              { value: `${college.rating}`, label: 'Rating' },
              { value: `₹${college.fees}`, label: 'Annual fees' },
            ]} />
          </div>
        )}
        {tab === 'Courses' && (
          <div className="bg-white border border-gray-200 rounded-2xl p-6" style={{ boxShadow: 'var(--shadow-sm)' }}>
            <h3 className="text-base font-semibold text-gray-800 mb-4">Available courses</h3>
            <CoursesTable courses={cutoffRows.length ? cutoffRows.map(r => ({ name: r.branch.replace(/\s*\(\d Years, Bachelor and Master of Technology \(Dual Degree\)\)/, ' (Dual Degree)').replace(/\s*\(\d Years, [^)]*\)/, ''), dur: Number(r.branch.match(/\((\d) Years/)?.[1] ?? 4), fees: `₹${college.fees}/yr` })) : college.courses} />   </div>
        )}
        {tab === 'Cutoffs' && (
          <div className="bg-white border border-gray-200 rounded-2xl p-6" style={{ boxShadow: 'var(--shadow-sm)' }}>
            <h3 className="text-base font-semibold text-gray-800 mb-1">Closing ranks – JoSAA 2026 (final round)</h3>
            <p className="text-xs text-gray-400 mb-3">Category ranks. Female-only seats are open to female candidates only. Lower rank = more competitive.</p>
            <div className="flex gap-2 mb-4">
              {(['Gender-Neutral', 'Female-only'] as const).map(g => (
                <button key={g} onClick={() => setGenderView(g)}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer"
                  style={{ background: genderView===g ? '#1A56DB' : '#F3F4F6', color: genderView===g ? 'white' : '#374151', border:'none', fontFamily:'inherit' }}>
                  {g === 'Gender-Neutral' ? 'Gender-neutral' : 'Female-only'}
                </button>
              ))}
            </div>
            {tableRows.length === 0 ? (
              <p className="text-sm text-gray-500">No cutoff data available for this college.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm" style={{ borderCollapse: 'collapse' }}>
                  <thead>
                    <tr className="border-b border-gray-200 text-left text-gray-500">
                      <th className="py-2.5 pr-4 font-semibold">Branch</th>
                      {CATS.map(c => <th key={c} className="py-2.5 px-3 font-semibold text-right">{c}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {tableRows.map(row => (
                      <tr key={row.branch} className="border-b border-gray-100 last:border-b-0">
                        <td className="py-2.5 pr-4 font-medium text-gray-800">{row.branch}</td>
                        {CATS.map(c => (
                          <td key={c} className="py-2.5 px-3 text-right text-gray-600">
                            {row.ranks[c] ? row.ranks[c].toLocaleString() : '–'}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
        {tab === 'Placements' && <PlacementCard college={college} />}
        {tab === 'Reviews' && <ReviewsSection collegeId={college.id} />}
      </div>
    </div>
  );
}
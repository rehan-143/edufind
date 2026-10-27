import { College } from '../../types/college';
import { CollegeStats } from './CollegeStats';
import { TOP_RECRUITERS } from '../../lib/constants';

export function PlacementCard({ college }: { college: College }) {
  const highest = Math.floor(parseInt(college.avgPkg) * 1.8);
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6" style={{ boxShadow: 'var(--shadow-sm)' }}>
      <h3 className="text-base font-semibold text-gray-800 mb-4">Placement statistics 2024</h3>
      <div className="mb-6">
        <CollegeStats stats={[
          { value: `${college.placement}%`, label: 'Placement rate' },
          { value: college.avgPkg,          label: 'Average package' },
          { value: `${highest} LPA`,        label: 'Highest package' },
          { value: '75+',                   label: 'Companies visited' },
        ]} />
      </div>
      <h3 className="text-sm font-semibold text-gray-800 mb-3">Top recruiters</h3>
      <div className="flex gap-2 flex-wrap">
        {TOP_RECRUITERS.map(r => (
          <span key={r} className="px-3 py-1 rounded-full text-sm text-gray-700 bg-gray-100">{r}</span>
        ))}
      </div>
    </div>
  );
}
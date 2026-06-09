'use client';
import { useState } from 'react';
import { useParams } from 'next/navigation';
import { colleges } from '../../../data/colleges';
import { CollegeDetailHero } from '../../../components/colleges/CollegeDetailHero';
import { CoursesTable } from '../../../components/colleges/CoursesTable';
import { PlacementCard } from '../../../components/colleges/PlacementCard';
import { ReviewsSection } from '../../../components/colleges/ReviewsSection';
import { CollegeStats } from '../../../components/colleges/CollegeStats';

const TABS = ['Overview', 'Courses', 'Placements', 'Reviews'] as const;

export default function CollegeDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [tab, setTab] = useState<typeof TABS[number]>('Overview');
  const college = colleges.find(c => c.id === Number(id));
  if (!college) return <div className="p-8 text-center text-gray-500">College not found.</div>;

  return (
    <div>
      <CollegeDetailHero college={college} />
      <div className="flex bg-white border-b border-gray-200 px-8 overflow-x-auto">
        {TABS.map(t => (
          <button key={t} onClick={() => setTab(t)}
            className="px-5 py-3.5 text-sm font-medium transition-all cursor-pointer"
            style={{ color: tab===t ? '#1A56DB' : '#6B7280', borderBottom: tab===t ? '2px solid #1A56DB' : '2px solid transparent', background:'none', borderTop:'none', borderLeft:'none', borderRight:'none', whiteSpace:'nowrap', fontFamily:'inherit' }}>
            {t}
          </button>
        ))}
      </div>
      <div className="p-8">
        {tab === 'Overview' && (
          <div className="grid grid-cols-3 gap-6">
            <div className="col-span-2 bg-white border border-gray-200 rounded-2xl p-6" style={{ boxShadow:'var(--shadow-sm)' }}>
              <h3 className="text-base font-semibold text-gray-800 mb-4">About {college.name}</h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-5">{college.desc}</p>
              {[['Type', college.type],['Location',`${college.location}, ${college.state}`],['Annual fees',`₹${college.fees}`],['Placement rate',`${college.placement}%`],['Avg package',college.avgPkg]].map(([k,v])=>(
                <div key={k} className="flex justify-between py-2.5 border-b border-gray-100 text-sm last:border-b-0">
                  <span className="text-gray-500">{k}</span>
                  <span className="font-medium text-gray-800">{v}</span>
                </div>
              ))}
            </div>
            <CollegeStats stats={[
              { value:`${college.placement}%`, label:'Placed' },
              { value:college.avgPkg,          label:'Avg LPA' },
              { value:`${college.rating}`,     label:'Rating' },
              { value:`₹${college.fees}`,      label:'Annual fees' },
            ]} />
          </div>
        )}
        {tab === 'Courses' && (
          <div className="bg-white border border-gray-200 rounded-2xl p-6" style={{ boxShadow:'var(--shadow-sm)' }}>
            <h3 className="text-base font-semibold text-gray-800 mb-4">Available courses</h3>
            <CoursesTable courses={college.courses} />
          </div>
        )}
        {tab === 'Placements' && <PlacementCard college={college} />}
        {tab === 'Reviews' && <ReviewsSection collegeId={college.id} />}
      </div>
    </div>
  );
}
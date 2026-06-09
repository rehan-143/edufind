'use client';
import { College } from '../../types/college';
import { CollegeCard } from './CollegeCard';

interface CollegeGridProps {
  colleges: College[];
}

export function CollegeGrid({ colleges }: CollegeGridProps) {
  if (!colleges.length) {
    return (
      <div className="text-center py-16 text-gray-400">
        <div style={{ fontSize: 48, marginBottom: 12, opacity: 0.4 }}>🔍</div>
        <h3 className="text-lg font-medium text-gray-600 mb-2">No colleges found</h3>
        <p className="text-sm">Try different filters or search terms</p>
      </div>
    );
  }
  return (
    <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))' }}>
      {colleges.map(c => <CollegeCard key={c.id} college={c} />)}
    </div>
  );
}
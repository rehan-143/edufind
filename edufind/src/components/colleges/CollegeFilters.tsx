'use client';
import Sidebar from '../../components/layout/Sidebar';

interface Filters {
  types: string[];
  states: string[];
  minRating: number;
  maxFees: number;
}

interface Props {
  filters: Filters;
  onChange: (f: Filters) => void;
  onClear: () => void;
}

export function CollegeFilters({ filters, onChange, onClear }: Props) {
  return <Sidebar filters={filters} onChange={onChange} onClear={onClear} />;
}
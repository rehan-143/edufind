import { useCompareStore } from '../store/compareStore';
import { College } from '../types/college';

export function useCompare() {
  const { compareList, toggleCompare, clearCompare, isCompared } = useCompareStore();

  const safeToggle = (college: College): 'added' | 'removed' | 'max' => {
    if (isCompared(college.id)) { toggleCompare(college); return 'removed'; }
    if (compareList.length >= 3) return 'max';
    toggleCompare(college);
    return 'added';
  };

  return { compareList, safeToggle, clearCompare, isCompared };
}
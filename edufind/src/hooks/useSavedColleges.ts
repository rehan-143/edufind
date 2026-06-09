import { useSavedStore } from '../store/savedStore';
import { colleges } from '../data/colleges';

export function useSavedColleges() {
  const { saved, toggleSave, clearSaved, isSaved } = useSavedStore();
  const savedColleges = colleges.filter((c) => saved.has(c.id));
  return { saved, savedColleges, toggleSave, clearSaved, isSaved };
}
// localStorage helpers for saved colleges (client only)
const SAVED_KEY = 'edufind_saved';
const COMPARE_KEY = 'edufind_compare';

export function getSaved(): number[] {
  if (typeof window === 'undefined') return [];
  try { return JSON.parse(localStorage.getItem(SAVED_KEY) ?? '[]'); }
  catch { return []; }
}

export function setSaved(ids: number[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(SAVED_KEY, JSON.stringify(ids));
}

export function getCompare(): number[] {
  if (typeof window === 'undefined') return [];
  try { return JSON.parse(localStorage.getItem(COMPARE_KEY) ?? '[]'); }
  catch { return []; }
}

export function setCompare(ids: number[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(COMPARE_KEY, JSON.stringify(ids));
}
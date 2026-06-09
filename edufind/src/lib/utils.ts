export function cn(...classes: (string | undefined | false | null)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function getChanceColor(chance: number): string {
  if (chance > 80) return '#057A55';
  if (chance > 60) return '#F59E0B';
  return '#C81E1E';
}

export function getBadgeStyle(type: string): { bg: string; color: string } {
  const map: Record<string, { bg: string; color: string }> = {
    govt:    { bg: '#EBF2FF', color: '#1A56DB' },
    private: { bg: '#EDEBFE', color: '#5521B5' },
    deemed:  { bg: '#FEF3C7', color: '#B45309' },
  };
  return map[type] ?? map.govt;
}
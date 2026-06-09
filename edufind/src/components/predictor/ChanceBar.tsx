import { getChanceColor } from '../../lib/utils';

export function ChanceBar({ chance }: { chance: number }) {
  return (
    <div style={{ width: 120 }}>
      <div className="text-right text-xs text-gray-400 mb-1">{chance}% chance</div>
      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <div className="h-full rounded-full transition-all" style={{ width: `${chance}%`, background: getChanceColor(chance) }} />
      </div>
    </div>
  );
}
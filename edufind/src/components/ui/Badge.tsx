import { getBadgeStyle } from '../../lib/utils';

export function Badge({ type }: { type: string }) {
  const { bg, color } = getBadgeStyle(type);
  return (
    <span
      className="text-xs font-semibold px-2 py-0.5 rounded-full uppercase tracking-wide"
      style={{ background: bg, color, fontSize: 10 }}
    >
      {type}
    </span>
  );
}
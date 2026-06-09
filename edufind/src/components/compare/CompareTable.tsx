import { College } from '../../types/college';

const ROWS: { label: string; get: (c: College) => string; num?: (c: College) => number; low?: boolean }[] = [
  { label: 'Type',        get: c => c.type.charAt(0).toUpperCase() + c.type.slice(1) },
  { label: 'Location',    get: c => `${c.location}, ${c.state}` },
  { label: 'Annual Fees', get: c => `₹${c.fees}`,       num: c => c.feesNum, low: true },
  { label: 'Avg Package', get: c => c.avgPkg,            num: c => parseInt(c.avgPkg) },
  { label: 'Placement %', get: c => `${c.placement}%`,  num: c => c.placement },
  { label: 'Rating',      get: c => `${c.rating} ★`,    num: c => c.rating },
];

export function CompareTable({ colleges }: { colleges: College[] }) {
  if (!colleges.length) {
    return (
      <div className="text-center py-12 text-gray-400">
        <div style={{ fontSize: 40, marginBottom: 12 }}>⚖️</div>
        <p className="text-sm">Add colleges above to start comparing</p>
      </div>
    );
  }
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse bg-white rounded-2xl overflow-hidden border border-gray-200" style={{ boxShadow: 'var(--shadow-sm)' }}>
        <thead>
          <tr>
            <th className="text-left px-4 py-5 text-xs font-semibold uppercase tracking-wider text-gray-500 bg-gray-50 border-b border-gray-200">Attribute</th>
            {colleges.map(c => (
              <th key={c.id} className="text-center px-4 py-5 text-sm font-semibold text-gray-800 bg-white border-b border-gray-200">
                {c.emoji} {c.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ROWS.map(({ label, get, num, low }) => {
            const vals = colleges.map(get);
            const nums = num ? colleges.map(num) : null;
            const bestIdx = nums ? (low ? nums.indexOf(Math.min(...nums)) : nums.indexOf(Math.max(...nums))) : -1;
            return (
              <tr key={label} className="hover:bg-gray-50">
                <td className="px-4 py-3 text-sm text-gray-500 font-medium bg-gray-50 border-r border-gray-200 border-b">{label}</td>
                {vals.map((v, i) => (
                  <td key={i} className="px-4 py-3 text-sm text-center border-b border-gray-100"
                    style={{ color: i === bestIdx ? '#057A55' : '#374151', fontWeight: i === bestIdx ? 600 : 400 }}>
                    {v} {i === bestIdx ? '✓' : ''}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
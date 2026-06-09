interface Stat {
  value: string;
  label: string;
}

export function CollegeStats({ stats }: { stats: Stat[] }) {
  return (
    <div className="grid grid-cols-4 gap-3">
      {stats.map(({ value, label }) => (
        <div key={label} className="bg-gray-50 rounded-xl p-4 text-center">
          <div
            className="text-2xl font-bold"
            style={{
              color: "#1A56DB",
              fontFamily: "'DM Serif Display', serif",
            }}
          >
            {value}
          </div>
          <div className="text-xs text-gray-400 mt-1">{label}</div>
        </div>
      ))}
    </div>
  );
}
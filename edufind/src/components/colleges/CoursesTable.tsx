import { Course } from '../../types/college';

export function CoursesTable({ courses }: { courses: Course[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-50">
            {['Course', 'Duration', 'Fees'].map(h => (
              <th key={h} className="text-left px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-gray-500 border-b border-gray-200">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {courses.map((c, i) => (
            <tr key={i} className="hover:bg-gray-50">
              <td className="px-4 py-3 text-sm text-gray-700 border-b border-gray-100">{c.name}</td>
              <td className="px-4 py-3 text-sm text-gray-700 border-b border-gray-100">{c.dur} years</td>
              <td className="px-4 py-3 text-sm text-gray-700 border-b border-gray-100">{c.fees}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
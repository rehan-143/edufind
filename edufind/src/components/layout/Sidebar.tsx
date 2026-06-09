'use client';

import { COLLEGE_TYPES, STATES, RATINGS } from '../../lib/constants';

interface Filters {
  types: string[];
  states: string[];
  minRating: number;
  maxFees: number;
}

interface SidebarProps {
  filters: Filters;
  onChange: (f: Filters) => void;
  onClear: () => void;
}

function toggle(arr: string[], val: string) {
  return arr.includes(val)
    ? arr.filter((x) => x !== val)
    : [...arr, val];
}

export default function Sidebar({
  filters,
  onChange,
  onClear,
}: SidebarProps) {
  return (
    <aside
      className="w-42.5 shrink-0 bg-white border-r border-gray-200 px-3 py-4 overflow-y-auto"
      style={{
        position: 'sticky',
        top: 64,
        height: 'calc(100vh - 64px)',
      }}
    >

      {/* HEADER */}

      <div className="flex items-center justify-between mb-4">
        <span className="text-[11px] font-bold uppercase text-gray-400">
          Filters
        </span>

        <button
          onClick={onClear}
          className="text-[11px] text-blue-600"
        >
          Clear all
        </button>
      </div>

      {/* TYPE */}

      <div className="mb-4">
        <h3 className="text-sm font-semibold mb-2">
          College Type
        </h3>

        {COLLEGE_TYPES.map(({ value, label }) => (
          <label
            key={value}
            className="flex items-center gap-2 py-1 text-sm cursor-pointer"
          >
            <input
              type="checkbox"
              checked={filters.types.includes(value)}
              onChange={() =>
                onChange({
                  ...filters,
                  types: toggle(filters.types, value),
                })
              }
            />

            {label}
          </label>
        ))}
      </div>

      <hr className="my-4" />

      {/* STATES */}

      <div className="mb-4">
        <h3 className="text-sm font-semibold mb-2">
          State
        </h3>

        {STATES.map((state) => (
          <label
            key={state}
            className="flex items-center gap-2 py-1 text-sm cursor-pointer"
          >
            <input
              type="checkbox"
              checked={filters.states.includes(state)}
              onChange={() =>
                onChange({
                  ...filters,
                  states: toggle(filters.states, state),
                })
              }
            />

            {state}
          </label>
        ))}
      </div>

      <hr className="my-4" />

      {/* RATING */}

      <div className="mb-4">
        <h3 className="text-sm font-semibold mb-2">
          Minimum Rating
        </h3>

        <label className="flex gap-2 py-1 text-sm">
          <input
            type="radio"
            name="rating"
            checked={filters.minRating === 0}
            onChange={() =>
              onChange({
                ...filters,
                minRating: 0,
              })
            }
          />

          Any Rating
        </label>

        {RATINGS.map(({ value, label }) => (
          <label
            key={value}
            className="flex gap-2 py-1 text-sm"
          >
            <input
              type="radio"
              name="rating"
              checked={filters.minRating === value}
              onChange={() =>
                onChange({
                  ...filters,
                  minRating: value,
                })
              }
            />

            {label}
          </label>
        ))}
      </div>

      <hr className="my-4" />

      {/* FEES */}

      <div>
        <h3 className="text-sm font-semibold mb-2">
          Max Fees
        </h3>

        <input
          type="range"
          min={50000}
          max={1000000}
          step={50000}
          value={filters.maxFees}
          onChange={(e) =>
            onChange({
              ...filters,
              maxFees: Number(e.target.value),
            })
          }
          className="w-full accent-blue-600"
        />

        <p className="text-xs mt-2 text-blue-600 font-medium">
          ₹{(filters.maxFees / 100000).toFixed(1)}L
        </p>
      </div>

    </aside>
  );
}
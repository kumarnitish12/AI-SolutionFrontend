"use client";

interface CollegeFiltersValue {
  search: string;
  location: string;
  maxFees: string;
  minRating: string;
  interest: string;
}

interface CollegeFiltersProps {
  value: CollegeFiltersValue;
  locations: string[];
  interests: string[];
  onChange: (next: CollegeFiltersValue) => void;
}

export function CollegeFilters({ value, locations, interests, onChange }: CollegeFiltersProps) {
  return (
    <div className="grid gap-3 rounded-lg border bg-white p-4 md:grid-cols-5">
      <input
        value={value.search}
        onChange={(event) => onChange({ ...value, search: event.target.value })}
        placeholder="Search college name"
        className="rounded border px-3 py-2 text-sm"
      />

      <select
        value={value.location}
        onChange={(event) => onChange({ ...value, location: event.target.value })}
        className="rounded border px-3 py-2 text-sm"
      >
        <option value="">All locations</option>
        {locations.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>

      <input
        value={value.maxFees}
        onChange={(event) => onChange({ ...value, maxFees: event.target.value })}
        type="number"
        min={0}
        placeholder="Max annual fees"
        className="rounded border px-3 py-2 text-sm"
      />

      <input
        value={value.minRating}
        onChange={(event) => onChange({ ...value, minRating: event.target.value })}
        type="number"
        min={0}
        max={5}
        step="0.1"
        placeholder="Min rating"
        className="rounded border px-3 py-2 text-sm"
      />

      <select
        value={value.interest}
        onChange={(event) => onChange({ ...value, interest: event.target.value })}
        className="rounded border px-3 py-2 text-sm"
      >
        <option value="">All interests</option>
        {interests.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </div>
  );
}

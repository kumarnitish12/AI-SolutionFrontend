"use client";

import { CollegeListItem } from "@/types/college";
import { useSaved } from "@/context/saved-context";

export function SaveCollegeButton({ college }: { college: CollegeListItem }) {
  const { isSaved, toggleSaved } = useSaved();
  const saved = isSaved(college.id);

  return (
    <button
      type="button"
      onClick={() => toggleSaved(college)}
      className="rounded border border-emerald-300 px-3 py-2 text-sm font-medium text-emerald-700"
    >
      {saved ? "Unsave College" : "Save College"}
    </button>
  );
}

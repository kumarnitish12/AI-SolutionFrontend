"use client";

import Link from "next/link";
import { CollegeListItem } from "@/types/college";
import { useCompare } from "@/context/compare-context";

export function CollegeCard({ college }: { college: CollegeListItem }) {
  const { toggleCollege, isSelected, selected } = useCompare();
  const selectedState = isSelected(college.id);
  const atLimit = selected.length >= 3 && !selectedState;

  return (
    <div className="rounded-lg border bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">{college.name}</h3>
          <p className="text-sm text-slate-600">{college.location}</p>
        </div>
        <span className="rounded bg-slate-100 px-2 py-1 text-xs font-medium">
          Rating {college.rating}
        </span>
      </div>

      <div className="mt-4 space-y-2 text-sm text-slate-700">
        <p>Annual Fees: Rs {college.fees.toLocaleString("en-IN")}</p>
      </div>

      <div className="mt-5 flex gap-3">
        <Link
          href={`/college/${college.id}`}
          className="rounded bg-slate-900 px-3 py-2 text-sm font-medium text-white"
        >
          View Details
        </Link>
        <button
          type="button"
          disabled={atLimit}
          onClick={() => toggleCollege(college)}
          className="rounded border border-slate-300 px-3 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-40"
        >
          {selectedState ? "Remove from Compare" : "Add to Compare"}
        </button>
      </div>
    </div>
  );
}

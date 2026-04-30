"use client";

import { useEffect, useState } from "react";
import { useCompare } from "@/context/compare-context";
import { compareColleges, fetchColleges } from "@/lib/api";
import { CollegeListItem } from "@/types/college";

export default function ComparePage() {
  const { selected, toggleCollege, isSelected } = useCompare();
  const [allColleges, setAllColleges] = useState<CollegeListItem[]>([]);
  const [rows, setRows] = useState<
    Array<{
      id: number;
      name: string;
      location: string;
      fees: number;
      rating: number;
      placement_percentage: number | null;
    }>
  >([]);
  const [loading, setLoading] = useState(false);
  const [compareError, setCompareError] = useState("");
  const [selectionLoading, setSelectionLoading] = useState(true);
  const [selectionError, setSelectionError] = useState("");

  useEffect(() => {
    setSelectionLoading(true);
    setSelectionError("");

    fetchColleges({ page: 1, limit: 50 })
      .then((res) => setAllColleges(res.data))
      .catch(() => setSelectionError("Unable to load colleges for comparison selection."))
      .finally(() => setSelectionLoading(false));
  }, []);

  useEffect(() => {
    if (selected.length < 2) {
      setRows([]);
      setCompareError("");
      return;
    }

    setLoading(true);
    setCompareError("");
    compareColleges(selected.map((item) => item.id))
      .then((res) => setRows(res.data))
      .catch(() => setCompareError("Unable to compare colleges right now. Please try again."))
      .finally(() => setLoading(false));
  }, [selected]);

  return (
    <section className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">Compare Colleges</h1>
        <p className="mt-1 text-sm text-slate-600">
          Compare critical decision metrics side by side.
        </p>
      </div>

      <div className="rounded-lg border bg-white p-4">
        <p className="text-sm font-medium text-slate-900">Select up to 3 colleges</p>
        <p className="mt-1 text-xs text-slate-600">
          Pick at least 2 colleges to enable comparison.
        </p>

        {selectionLoading ? (
          <p className="mt-3 text-sm text-slate-600">Loading college options...</p>
        ) : selectionError ? (
          <p className="mt-3 text-sm text-red-600">{selectionError}</p>
        ) : (
          <div className="mt-3 flex flex-wrap gap-2">
            {allColleges.map((college) => {
              const selectedState = isSelected(college.id);
              const atLimit = selected.length >= 3 && !selectedState;

              return (
                <button
                  key={college.id}
                  type="button"
                  disabled={atLimit}
                  onClick={() => toggleCollege(college)}
                  className={`rounded-full border px-3 py-1 text-xs ${
                    selectedState
                      ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                      : "border-slate-300 bg-white text-slate-700"
                  } disabled:cursor-not-allowed disabled:opacity-40`}
                >
                  {college.name}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {selected.length < 2 ? (
        <div className="rounded-lg border bg-white p-6 text-sm text-slate-600">
          Select at least 2 colleges to compare.
        </div>
      ) : loading ? (
        <p className="text-sm text-slate-600">Preparing comparison...</p>
      ) : compareError ? (
        <p className="text-sm text-red-600">{compareError}</p>
      ) : (
        <div className="overflow-x-auto rounded-lg border bg-white p-4">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b">
                <th className="py-2 pr-4">Metric</th>
                {rows.map((college) => (
                  <th key={college.id} className="py-2 pr-4">
                    {college.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="py-2 pr-4 font-medium">Fees</td>
                {rows.map((college) => (
                  <td key={college.id} className="py-2 pr-4">
                    Rs {college.fees.toLocaleString("en-IN")}
                  </td>
                ))}
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-4 font-medium">Placement %</td>
                {rows.map((college) => (
                  <td key={college.id} className="py-2 pr-4">
                    {college.placement_percentage ?? "N/A"}
                  </td>
                ))}
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-4 font-medium">Rating</td>
                {rows.map((college) => (
                  <td key={college.id} className="py-2 pr-4">
                    {college.rating}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-2 pr-4 font-medium">Location</td>
                {rows.map((college) => (
                  <td key={college.id} className="py-2 pr-4">
                    {college.location}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

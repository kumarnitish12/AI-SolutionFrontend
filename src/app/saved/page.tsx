"use client";

import Link from "next/link";
import { useSaved } from "@/context/saved-context";
import { SaveCollegeButton } from "@/components/save-college-button";

export default function SavedCollegesPage() {
  const { saved } = useSaved();

  return (
    <section className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">Saved Colleges</h1>
        <p className="mt-1 text-sm text-slate-600">Review and manage your shortlist.</p>
      </div>

      {!saved.length ? (
        <div className="rounded-lg border bg-white p-6 text-sm text-slate-600">
          No saved colleges yet. Save from the listing or detail page.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {saved.map((college) => (
            <article key={college.id} className="rounded-lg border bg-white p-5 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900">{college.name}</h3>
              <p className="mt-1 text-sm text-slate-600">{college.location}</p>
              <div className="mt-3 space-y-1 text-sm text-slate-700">
                <p>Rating: {college.rating}</p>
                <p>Fees: {college.feesRange || "N/A"}</p>
                <p>
                  Placement:{" "}
                  {college.placementPercentage === null ? "N/A" : `${college.placementPercentage}%`}
                </p>
              </div>
              <div className="mt-4 flex gap-3">
                <Link
                  href={`/college/${college.id}`}
                  className="rounded bg-slate-900 px-3 py-2 text-sm font-medium text-white"
                >
                  View Details
                </Link>
                <SaveCollegeButton college={college} />
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

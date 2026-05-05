"use client";

import { useEffect, useState } from "react";
import { CollegeCard } from "@/components/college-card";
import { CollegeFilters } from "@/components/college-filters";
import { CompareBar } from "@/components/compare-bar";
import { fetchCollegeFacets, fetchColleges } from "@/lib/api";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { CollegeListItem } from "@/types/college";
import { useSaved } from "@/context/saved-context";

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [maxFees, setMaxFees] = useState("");
  const [minRating, setMinRating] = useState("");
  const [interest, setInterest] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [data, setData] = useState<CollegeListItem[]>([]);
  const [total, setTotal] = useState(0);
  const [locations, setLocations] = useState<string[]>([]);
  const [interests, setInterests] = useState<string[]>([]);
  const { saved } = useSaved();
  const limit = 10;

  const debouncedSearch = useDebouncedValue(search, 500);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, location, maxFees, minRating, interest]);

  useEffect(() => {
    fetchCollegeFacets()
      .then((facets) => {
        setLocations(facets.locations ?? []);
        setInterests(facets.interests ?? []);
      })
      .catch(() => {
        setLocations([]);
        setInterests([]);
      });
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");

    fetchColleges({
      page,
      limit,
      search: debouncedSearch || undefined,
      location: location || undefined,
      maxFees: maxFees || undefined,
      minRating: minRating || undefined,
      interest: interest || undefined
    })
      .then((res) => {
        if (!active) return;
        setData(res.data);
        setTotal(res.total);
      })
      .catch(() => {
        if (!active) return;
        setError("Failed to load colleges. Please try again.");
      })
      .finally(() => {
        if (!active) return;
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [page, debouncedSearch, location, maxFees, minRating, interest]);

  const totalPages = Math.max(1, Math.ceil(total / limit));

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Find Your Best-fit College</h1>
        <p className="mt-1 text-sm text-slate-600">
          Search, filter and shortlist colleges for an informed decision.
        </p>
      </div>

      <CollegeFilters
        value={{ search, location, maxFees, minRating, interest }}
        locations={locations}
        interests={interests}
        onChange={(next) => {
          setSearch(next.search);
          setLocation(next.location);
          setMaxFees(next.maxFees);
          setMinRating(next.minRating);
          setInterest(next.interest);
        }}
      />

      {loading ? (
        <p className="text-sm text-slate-600">Loading colleges...</p>
      ) : error ? (
        <p className="text-sm text-red-600">{error}</p>
      ) : data.length === 0 ? (
        <div className="rounded-lg border bg-white p-6 text-sm text-slate-600">
          No colleges found for the selected filters.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {data.map((college) => (
            <CollegeCard key={college.id} college={college} />
          ))}
        </div>
      )}

      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-600">
          Page {page} of {totalPages}
        </p>
        <div className="flex gap-2">
          <button
            disabled={page <= 1}
            onClick={() => setPage((curr) => Math.max(1, curr - 1))}
            className="rounded border px-3 py-2 text-sm disabled:opacity-40"
          >
            Previous
          </button>
          <button
            disabled={page >= totalPages}
            onClick={() => setPage((curr) => Math.min(totalPages, curr + 1))}
            className="rounded border px-3 py-2 text-sm disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>

      {saved.length ? (
        <div className="rounded-lg border bg-white p-4">
          <p className="text-sm font-medium text-slate-900">Saved Colleges ({saved.length})</p>
          <p className="mt-1 text-sm text-slate-600">
            {saved.map((college) => college.name).join(", ")}
          </p>
        </div>
      ) : null}

      <CompareBar />
    </section>
  );
}

"use client";

import Link from "next/link";
import { useCompare } from "@/context/compare-context";

export function CompareBar() {
  const { selected } = useCompare();

  if (!selected.length) {
    return null;
  }

  return (
    <div className="sticky bottom-4 mt-8 rounded-lg border bg-white p-4 shadow-lg">
      <p className="text-sm text-slate-700">
        {selected.length} selected for comparison:{" "}
        <span className="font-medium">{selected.map((item) => item.name).join(", ")}</span>
      </p>
      <Link
        href="/compare"
        className="mt-3 inline-block rounded bg-indigo-600 px-4 py-2 text-sm font-medium text-white"
      >
        Open Compare Tool
      </Link>
    </div>
  );
}

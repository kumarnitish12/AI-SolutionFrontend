"use client";

import { FormEvent, useState } from "react";
import { predictColleges } from "@/lib/api";
import { CollegeListItem } from "@/types/college";

export default function PredictorPage() {
  const [exam, setExam] = useState<"JEE" | "NEET">("JEE");
  const [rank, setRank] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ rankBand: string; suggestions: CollegeListItem[] } | null>(null);
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await predictColleges({ exam, rank: Number(rank) });
      setResult({ rankBand: response.rankBand, suggestions: response.suggestions });
    } catch {
      setError("Could not fetch prediction. Please check input and retry.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">College Predictor</h1>
        <p className="mt-1 text-sm text-slate-600">
          Get quick, rule-based suggestions based on exam and rank.
        </p>
      </div>

      <form onSubmit={onSubmit} className="grid gap-4 rounded-lg border bg-white p-5 md:grid-cols-3">
        <select
          value={exam}
          onChange={(event) => setExam(event.target.value as "JEE" | "NEET")}
          className="rounded border px-3 py-2 text-sm"
        >
          <option value="JEE">JEE</option>
          <option value="NEET">NEET</option>
        </select>

        <input
          value={rank}
          onChange={(event) => setRank(event.target.value)}
          type="number"
          min={1}
          required
          placeholder="Enter your rank"
          className="rounded border px-3 py-2 text-sm"
        />

        <button
          type="submit"
          disabled={loading}
          className="rounded bg-slate-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
        >
          {loading ? "Predicting..." : "Predict Colleges"}
        </button>
      </form>

      {error ? <p className="text-sm text-red-600">{error}</p> : null}

      {result ? (
        <div className="rounded-lg border bg-white p-5">
          <p className="text-sm text-slate-600">Your rank band: {result.rankBand}</p>
          <ul className="mt-3 space-y-3">
            {result.suggestions.length ? (
              result.suggestions.map((college) => (
                <li key={college.id} className="rounded bg-slate-50 p-3 text-sm">
                  <p className="font-medium">{college.name}</p>
                  <p className="text-slate-600">
                    {college.location} | Fees Rs {college.fees.toLocaleString("en-IN")} | Rating{" "}
                    {college.rating}
                  </p>
                </li>
              ))
            ) : (
              <li className="text-sm text-slate-600">No recommendations found for this input.</li>
            )}
          </ul>
        </div>
      ) : null}
    </section>
  );
}

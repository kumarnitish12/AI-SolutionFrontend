import { CollegeDetail, CollegeListItem } from "@/types/college";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000";

export interface CollegeListResponse {
  data: CollegeListItem[];
  total: number;
  page: number;
  limit: number;
}

export interface CollegeFacetsResponse {
  locations: string[];
  interests: string[];
}

export async function fetchColleges(params: Record<string, string | number | undefined>) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      query.set(key, String(value));
    }
  });

  const response = await fetch(`${API_BASE_URL}/colleges?${query.toString()}`, {
    cache: "no-store"
  });

  if (!response.ok) {
    throw new Error("Unable to fetch colleges");
  }

  return (await response.json()) as CollegeListResponse;
}

export async function fetchCollegeById(id: string) {
  const response = await fetch(`${API_BASE_URL}/colleges/${id}`, { cache: "no-store" });
  if (!response.ok) {
    throw new Error("Unable to fetch college details");
  }
  return (await response.json()) as CollegeDetail;
}

export async function fetchCollegeFacets() {
  const response = await fetch(`${API_BASE_URL}/colleges/facets`, { cache: "no-store" });
  if (!response.ok) {
    throw new Error("Unable to fetch filter facets");
  }
  return (await response.json()) as CollegeFacetsResponse;
}

export async function predictColleges(payload: { exam: "JEE" | "NEET"; rank: number }) {
  const response = await fetch(`${API_BASE_URL}/predict`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error("Prediction request failed");
  }

  return response.json();
}

export async function compareColleges(collegeIds: number[]) {
  const response = await fetch(`${API_BASE_URL}/colleges/compare`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ collegeIds })
  });

  if (!response.ok) {
    throw new Error("Unable to compare colleges");
  }

  return (await response.json()) as {
    data: Array<{
      id: number;
      name: string;
      location: string;
      feesRange: string;
      rating: number;
      placementPercentage: number | null;
    }>;
  };
}

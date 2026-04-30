"use client";

import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from "react";
import { CollegeListItem } from "@/types/college";

interface CompareContextValue {
  selected: CollegeListItem[];
  toggleCollege: (college: CollegeListItem) => void;
  isSelected: (id: number) => boolean;
}

const CompareContext = createContext<CompareContextValue | undefined>(undefined);

export function CompareProvider({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState<CollegeListItem[]>([]);

  useEffect(() => {
    const raw = localStorage.getItem("compareColleges");
    if (raw) {
      setSelected(JSON.parse(raw));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("compareColleges", JSON.stringify(selected));
  }, [selected]);

  const value = useMemo<CompareContextValue>(
    () => ({
      selected,
      toggleCollege: (college) => {
        setSelected((prev) => {
          const exists = prev.some((item) => item.id === college.id);
          if (exists) {
            return prev.filter((item) => item.id !== college.id);
          }
          if (prev.length >= 3) {
            return prev;
          }
          return [...prev, college];
        });
      },
      isSelected: (id) => selected.some((item) => item.id === id)
    }),
    [selected]
  );

  return <CompareContext.Provider value={value}>{children}</CompareContext.Provider>;
}

export function useCompare() {
  const context = useContext(CompareContext);
  if (!context) {
    throw new Error("useCompare must be used inside CompareProvider");
  }
  return context;
}

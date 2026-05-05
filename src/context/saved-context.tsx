"use client";

import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from "react";
import { CollegeListItem } from "@/types/college";
import { toggleSavedCollege } from "@/lib/saved-colleges";

interface SavedContextValue {
  saved: CollegeListItem[];
  toggleSaved: (college: CollegeListItem) => void;
  isSaved: (id: number) => boolean;
}

const SavedContext = createContext<SavedContextValue | undefined>(undefined);

export function SavedProvider({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState<CollegeListItem[]>([]);

  useEffect(() => {
    const raw = localStorage.getItem("savedColleges");
    if (!raw) return;
    setSaved(JSON.parse(raw));
  }, []);

  useEffect(() => {
    localStorage.setItem("savedColleges", JSON.stringify(saved));
  }, [saved]);

  const value = useMemo<SavedContextValue>(
    () => ({
      saved,
      toggleSaved: (college) => {
        setSaved((prev) => toggleSavedCollege(prev, college));
      },
      isSaved: (id) => saved.some((item) => item.id === id)
    }),
    [saved]
  );

  return <SavedContext.Provider value={value}>{children}</SavedContext.Provider>;
}

export function useSaved() {
  const context = useContext(SavedContext);
  if (!context) {
    throw new Error("useSaved must be used inside SavedProvider");
  }
  return context;
}

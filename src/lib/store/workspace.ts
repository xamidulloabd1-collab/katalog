"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Theme = "light" | "dark" | "system";
export type Lang = "uz" | "ru" | "en";

interface WorkspaceState {
  activeBrandId: string | null;
  lang: Lang;
  theme: Theme;
  selectedCatalogId: string | null;
  viewMode: "grid" | "list";
  onboardingDone: boolean;
  setBrand: (id: string | null) => void;
  setLang: (l: Lang) => void;
  setTheme: (t: Theme) => void;
  setCatalog: (id: string | null) => void;
  setViewMode: (v: "grid" | "list") => void;
  completeOnboarding: () => void;
}
export const useWorkspace = create<WorkspaceState>()(
  persist(
    (set) => ({
      activeBrandId: null, lang: "uz", theme: "system",
      selectedCatalogId: null, viewMode: "grid", onboardingDone: false,
      setBrand: (id) => set({ activeBrandId: id }),
      setLang: (lang) => set({ lang }),
      setTheme: (theme) => set({ theme }),
      setCatalog: (selectedCatalogId) => set({ selectedCatalogId }),
      setViewMode: (viewMode) => set({ viewMode }),
      completeOnboarding: () => set({ onboardingDone: true }),
    }),
    { name: "katalogbot-workspace" }
  )
);

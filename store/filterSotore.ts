import { create } from "zustand";
import { PropertyTypeFilter } from "../types";

type FilterState = {
  search: string;
  type: PropertyTypeFilter;
  bedroom: number | null;
  minPrice: number | null;
  maxPrice: number | null;
  setSearch: (value: string) => void;
  setType: (value: PropertyTypeFilter) => void;
  setBedroom: (value: number | null) => void;
  setMinPrice: (value: number | null) => void;
  setMaxPrice: (value: number | null) => void;
  resetFilters: () => void;
};

const initialFilters = {
  search: "",
  type: null as PropertyTypeFilter,
  bedroom: null as number | null,
  minPrice: null as number | null,
  maxPrice: null as number | null,
};

export const useFilterStore = create<FilterState>((set) => ({
  ...initialFilters,

  setSearch: (value) => set({ search: value }),
  setType: (value) => set({ type: value }),
  setBedroom: (value) => set({ bedroom: value }),
  setMinPrice: (value) => set({ minPrice: value }),
  setMaxPrice: (value) => set({ maxPrice: value }),
  resetFilters: () => set(initialFilters),
}));

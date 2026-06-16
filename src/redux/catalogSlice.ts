import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type SortOption =
  | "recommended"
  | "price_asc"
  | "price_desc"
  | "rating"
  | "newest";

export type PriceRange = "all" | "under500" | "500-1500" | "1500-3000" | "above3000";

interface CatalogState {
  sortBy: SortOption;
  categories: string[];
  priceRange: PriceRange;
  sizes: string[];
}

const initialState: CatalogState = {
  sortBy: "recommended",
  categories: [],
  priceRange: "all",
  sizes: [],
};

const catalogSlice = createSlice({
  name: "catalog",
  initialState,
  reducers: {
    setSortBy: (state, action: PayloadAction<SortOption>) => {
      state.sortBy = action.payload;
    },
    setCategories: (state, action: PayloadAction<string[]>) => {
      state.categories = action.payload;
    },
    setPriceRange: (state, action: PayloadAction<PriceRange>) => {
      state.priceRange = action.payload;
    },
    setSizes: (state, action: PayloadAction<string[]>) => {
      state.sizes = action.payload;
    },
    resetFilters: (state) => {
      state.categories = [];
      state.priceRange = "all";
      state.sizes = [];
    },
  },
});

export const { setSortBy, setCategories, setPriceRange, setSizes, resetFilters } =
  catalogSlice.actions;

export default catalogSlice.reducer;

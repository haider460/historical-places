import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Place } from "../../types/types";
import type { RootState } from "../../app/store";
import type { PlacesState } from "./types";

const initialState: PlacesState = {
  items: [],
  visited: {},
  status: "idle",
};

const slice = createSlice({
  name: "places",
  initialState,
  reducers: {
    loadPlaces: (state) => {
      state.status = "loading";
      state.error = undefined;
    },
    loadPlacesSuccess: (state, action: PayloadAction<Place[]>) => {
      state.items = action.payload;
      state.status = "succeeded";
    },
    loadPlacesFailure: (state, action: PayloadAction<string>) => {
      state.status = "failed";
      state.error = action.payload;
    },

    toggleVisited: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      state.visited[id] = !state.visited[id];
      try {
        localStorage.setItem("visitedPlaces", JSON.stringify(state.visited));
      } catch {
        // Ignore
      }
    },
    hydrateVisited: (state, action: PayloadAction<Record<string, boolean>>) => {
      state.visited = action.payload || {};
    },
  },
});

export const {
  loadPlaces,
  loadPlacesSuccess,
  loadPlacesFailure,
  toggleVisited,
  hydrateVisited,
} = slice.actions;

export default slice.reducer;

// Selectors
export const selectPlacesState = (s: RootState) => s.places;
export const selectAllPlaces = (s: RootState) => s.places.items;
export const selectVisitedMap = (s: RootState) => s.places.visited;
export const selectPlaceById = (id: string) => (s: RootState) =>
  s.places.items.find((p) => p.id === id);

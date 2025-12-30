import { create } from "zustand";
import { devtools } from "zustand/middleware";

type AppState = {
  // Example state properties
  isLoading: boolean;
  error: string | null;

  // Actions
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
};

const initialState = {
  isLoading: false,
  error: null,
};

export const useAppStore = create<AppState>()(
  devtools(
    (set) => ({
      ...initialState,

      setLoading: (loading) => set({ isLoading: loading }, false, "setLoading"),

      setError: (error) => set({ error }, false, "setError"),

      reset: () => set(initialState, false, "reset"),
    }),
    {
      name: "app-store", // Name for Redux DevTools
    }
  )
);


















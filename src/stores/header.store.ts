import { create } from "zustand";
import { devtools } from "zustand/middleware";

type HeaderState = {
  title: string;
  showBackArrow: boolean;
  onBackClick?: () => void;
  
  // Actions
  setTitle: (title: string) => void;
  setBackArrow: (show: boolean, onBackClick?: () => void) => void;
  resetTitle: () => void;
};

const initialState = {
  title: "",
  showBackArrow: false,
  onBackClick: undefined,
};

export const useHeaderStore = create<HeaderState>()(
  devtools(
    (set) => ({
      ...initialState,

      setTitle: (title) => set({ title }, false, "setTitle"),

      setBackArrow: (show, onBackClick) => 
        set({ showBackArrow: show, onBackClick }, false, "setBackArrow"),

      resetTitle: () => set(initialState, false, "resetTitle"),
    }),
    {
      name: "header-store", // Name for Redux DevTools
    }
  )
);

















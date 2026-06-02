import { create } from "zustand";
import type { ColorOption } from "../types/color";

interface ColorState {
  colors: ColorOption[];
  addColor: (hex: string) => void;
  deleteColor: (id: string) => void;
}

export const useColorStore = create<ColorState>((set) => ({
  colors: [],
  addColor: (hex: string) =>
    set((s) => ({
      colors: [...s.colors, { id: crypto.randomUUID(), hex }],
    })),
  deleteColor: (id) =>
    set((s) => ({
      colors: s.colors.filter((c) => c.id !== id),
    })),
}));

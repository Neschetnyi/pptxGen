import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type Slide = {
  id: string;
  type: string;
  content: any;
};

const initialState: Slide[] = JSON.parse(
  localStorage.getItem("slides") || "[]",
);

const slice = createSlice({
  name: "slides",
  initialState,
  reducers: {
    addSlide: (state) => {
      state.push({
        id: crypto.randomUUID(),
        type: "hero",
        content: {},
      });
    },

    updateSlide: (state, action: PayloadAction<Slide>) => {
      const index = state.findIndex((s) => s.id === action.payload.id);
      if (index !== -1) state[index] = action.payload;
    },

    // 🔥 RESET
    resetSlides: () => {
      return [];
    },
  },
});

export const { addSlide, updateSlide, resetSlides } = slice.actions;
export default slice.reducer;

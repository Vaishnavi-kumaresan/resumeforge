import { createSlice } from "@reduxjs/toolkit";

export const FONTS = {
  "Inter": "'Inter', sans-serif",
  "Lora": "'Lora', serif",
  "Source Serif": "'Source Serif 4', serif",
  "IBM Plex Sans": "'IBM Plex Sans', sans-serif",
};
export const SPACING = { Compact: 0.8, Normal: 1, Relaxed: 1.25 };
export const COLORS = ["#1f6f8b", "#2d6a4f", "#7b2d5b", "#b4472a", "#2b2d42", "#3a4fa3"];

const designSlice = createSlice({
  name: "design",
  initialState: { template: "professional", font: "Inter", color: "#1f6f8b", spacing: "Normal", fontSize: 10.5 },
  reducers: {
    setDesign(state, { payload: { key, value } }) {
      state[key] = value;
    },
  },
});

export const { setDesign } = designSlice.actions;
export default designSlice.reducer;

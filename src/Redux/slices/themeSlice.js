// src/Redux/slices/themeSlice.js
import { createSlice } from "@reduxjs/toolkit";

const persistedTheme = localStorage.getItem("theme") || "yellow";

const initialState = {
  theme: persistedTheme,
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.theme = state.theme === "yellow" ? "dark" : "yellow";
      localStorage.setItem("theme", state.theme);
    },
    setTheme: (state, action) => {
      state.theme = action.payload;
      localStorage.setItem("theme", state.theme);
    },
  },
});

export const { toggleTheme, setTheme } = themeSlice.actions;
export default themeSlice.reducer;

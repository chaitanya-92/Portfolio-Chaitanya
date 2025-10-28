import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "./slices/themeSlice";
import eyeReducer from "./slices/eyeSlice";

// Load persisted state from localStorage
const persistedTheme = localStorage.getItem("theme") || "yellow";
const persistedEyes = localStorage.getItem("eyesVisible");
const initialEyes = persistedEyes !== null ? persistedEyes === "true" : true;

export const store = configureStore({
  reducer: {
    theme: themeReducer,
    eye: eyeReducer,
  },
  preloadedState: {
    theme: { theme: persistedTheme },
    eye: { visible: initialEyes },
  },
});

// Subscribe to store updates and save theme + eye visibility to localStorage
store.subscribe(() => {
  const state = store.getState();
  localStorage.setItem("theme", state.theme.theme);
  localStorage.setItem("eyesVisible", state.eye.visible);
});

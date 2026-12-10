import { configureStore } from "@reduxjs/toolkit";
import resume from "./resumeSlice";
import design from "./designSlice";

const KEY = "resumeforge:v1";

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : undefined;
  } catch {
    return undefined; // corrupt or blocked storage: fall back to defaults
  }
}

export const store = configureStore({
  reducer: { resume, design },
  preloadedState: load(),
});

// Auto-save: debounce writes so typing doesn't hammer localStorage.
let timer;
store.subscribe(() => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(store.getState()));
    } catch {}
  }, 300);
});

import { configureStore } from "@reduxjs/toolkit";
import slideReducer from "../features/slides/slideSlice";

export const store = configureStore({
  reducer: {
    slides: slideReducer,
  },
});

// 🔥 СИНХРОНИЗАЦИЯ С LOCALSTORAGE
store.subscribe(() => {
  const state = store.getState().slides;

  if (state.length === 0) {
    localStorage.removeItem("slides");
  } else {
    localStorage.setItem("slides", JSON.stringify(state));
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

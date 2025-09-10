import { configureStore } from "@reduxjs/toolkit";
import clinicsReducer from "./features/clinicsSlice.js" // ✅ correct path

export const store = configureStore({
  reducer: {
    clinics: clinicsReducer,
  },
});

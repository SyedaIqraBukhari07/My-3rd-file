import { createSlice } from "@reduxjs/toolkit";

const clinicsSlice = createSlice({
  name: "clinics",
  initialState: {
    featuredClinics: [],
    isLoading: false,
  },
  reducers: {
    setClinics: (state, action) => {
      state.featuredClinics = action.payload;
    },
  },
});

export const { setClinics } = clinicsSlice.actions;
export default clinicsSlice.reducer;

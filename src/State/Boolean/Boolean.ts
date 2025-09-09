import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  value: false,
};

const BooleanSlice = createSlice({
  name: "BooleanSlice",
  initialState,
  reducers: {
    ToggleBool: (state) => {
      state.value = !state.value;
    },
  },
});

export const { ToggleBool } = BooleanSlice.actions;
export default BooleanSlice.reducer;

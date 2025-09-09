import { createSlice } from "@reduxjs/toolkit";

interface ColorState {
  value: string;
}

const initialState: ColorState = {
  value: "bg-blue-400",
};

export const ColorSlice = createSlice({
  name: "ColorSlice",
  initialState,
  reducers: {
    toRed: (state) => {
      state.value = "bg-red-400";
    },
    toGreen: (state) => {
      state.value = "bg-green-400";
    },
    toPurple: (state) => {
      state.value = "bg-purple-500";
    },
  },
});

export const { toRed, toGreen, toPurple } = ColorSlice.actions;
export default ColorSlice.reducer;

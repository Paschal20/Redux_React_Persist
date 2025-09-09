import type { PayloadAction } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";

interface CounterState {
  value: number;
}

const initialState: CounterState = {
  value: 0,
};

const CounterSlice = createSlice({
  name: "Counter",
  initialState,
  reducers: {
    increement: (state) => {
      state.value += 1;
    },
    decreement: (state) => {
      state.value -= 1;
    },
    increaseByAmount: (state, Action:PayloadAction<number>) => {
        state.value += Action.payload
    }
  },
});

export const { increement, decreement, increaseByAmount } = CounterSlice.actions;
export default CounterSlice.reducer;

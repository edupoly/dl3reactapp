import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  count: 0,
};

export const counterSlice = createSlice({
  name: "CounterS",
  initialState,
  reducers: {
    incrementCount: (state) => {
      state.count++;
    },
    decrementCount: (state) => {
      state.count--;
    },
  },
});

export const { incrementCount, decrementCount } = counterSlice.actions;

const CounterReducer = counterSlice.reducer;
export default CounterReducer;

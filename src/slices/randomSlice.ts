import { createSlice } from "@reduxjs/toolkit";

interface RandomState {
  numbers: number[];
}

const initialState: RandomState = {
  numbers: [],
};

const randomSlice = createSlice({
  name: "random",
  initialState,
  reducers: {
    addRandomNumber: (state) => {
      const random = Math.floor(Math.random() * 11);
      state.numbers.push(random);
    },
    clearNumbers: (state) => {
      state.numbers = [];
    },
  },
});

export const { addRandomNumber, clearNumbers } = randomSlice.actions;
export default randomSlice.reducer;

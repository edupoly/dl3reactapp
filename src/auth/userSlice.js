import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "user",
  initialState: {
    user: null,
    cartItems: null,
  },
  reducers: {
    updateUser: (state, action) => {
      state.user = action.payload;
    },
    updateCartItems: (state, action) => {
      state.cartItems = action.payload;
    },
    clearUser: (state) => {
      state.user = null;
    },
  },
});

export const { updateUser, updateCartItems, clearUser } = userSlice.actions;

const userReducer = userSlice.reducer;
export default userReducer;

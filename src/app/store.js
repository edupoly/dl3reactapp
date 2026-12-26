import { configureStore } from "@reduxjs/toolkit";
import CounterReducer from "../CounterSlice";
import TodoListReducer from "../TodolistSlice";
import { productApi } from "../services/productsapi";
import UserReducer from "../auth/userSlice";

import { authApi } from "../services/authapi";
export const store = configureStore({
  reducer: {
    counterR: CounterReducer,
    todolistR: TodoListReducer,
    userR: UserReducer,
    [productApi.reducerPath]: productApi.reducer,
    [authApi.reducerPath]: authApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(productApi.middleware, authApi.middleware),
});

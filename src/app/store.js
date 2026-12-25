import { configureStore } from "@reduxjs/toolkit";
import CounterReducer from "../CounterSlice";
import TodoListReducer from "../TodolistSlice";

export const store = configureStore({
  reducer: {
    counterR: CounterReducer,
    todolistR: TodoListReducer,
  },
});

import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  todos: ["goto goa", "place thing in right", "create button"],
};
//creating slice
const todolistSlice = createSlice({
  name: "TodolistS",
  initialState,
  reducers: {
    addTodo: (state, action) => {
      state.todos.push(action.payload);
    },
    deleteTodo: () => {},
  },
});

//exporting reducer and actions

export const { addTodo, deleteTodo } = todolistSlice.actions;

const TodoListReducer = todolistSlice.reducer;
export default TodoListReducer;

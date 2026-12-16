import { useState, useEffect } from "react";
import Todo from "./Todo";
function Todolist() {
  console.log("Todolist component loading starts");

  var [todos, setTodos] = useState([
    "goto goa",
    "play cricket",
    "pay fee",
    "get veggies",
  ]);
  useEffect(() => {
    console.log("Todolist component mounted");
  }, []);
  function addTodo() {
    var newTodo = document.getElementById("ntd").value;
    setTodos([...todos, newTodo]);
  }
  function deleteTodo(index) {
    var temp = [...todos];
    temp.splice(index, 1);
    setTodos([...temp]);

    // setTodos((oldValues) => {
    //   return oldValues.filter((t, i) => {
    //     if (i !== index) {
    //       return true;
    //     }
    //   });
    // });
  }
  return (
    <div className="mybox">
      <h1>Todolist</h1>
      <input type="text" id="ntd" />
      <button
        onClick={() => {
          addTodo();
        }}
      >
        Add Todo
      </button>
      <ul style={{ listStyle: "none", padding: "0px" }}>
        {todos.map((todo, i) => {
          return (
            <Todo key={i} todo={todo} i={i} deleteTodo={deleteTodo}></Todo>
          );
        })}
      </ul>
    </div>
  );
}

export default Todolist;

import { useState } from "react";

function Todolist() {
  var [todos, setTodos] = useState([
    "goto goa",
    "play cricket",
    "pay fee",
    "get veggies",
  ]);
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
      <ul>
        {todos.map((todo, i) => {
          return (
            <li style={{ padding: "5px" }}>
              {todo}
              <button
                onClick={() => {
                  deleteTodo(i);
                }}
              >
                Delete
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default Todolist;

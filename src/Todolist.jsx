import { useState } from "react";

function Todolist() {
  var [todos, setTodos] = useState([
    "goto goa",
    "play cricket",
    "pay fee",
    "get veggies",
  ]);
  var [newtodo, setNewtodo] = useState("");
  function addTodo() {
    setTodos([...todos, newtodo]);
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
      <input
        type="text"
        onChange={(event) => {
          setNewtodo(event.target.value);
        }}
      />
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

import { useEffect, memo } from "react";

function Todo(props) {
  console.log(props.todo + " loding starts");

  useEffect(() => {
    console.log(props.todo + " mounted ");
  }, []);

  useEffect(() => {
    console.log(props.todo + " rendered ");
  });

  return (
    <li
      style={{
        borderRadius: "5px",
        border: "1px solid lightgray",
        margin: "5px",
        padding: "5px",
        display: "flex",
        justifyContent: "space-between",
      }}
    >
      {props.todo}
      <button
        onClick={() => {
          props.deleteTodo(props.i);
        }}
      >
        Delete
      </button>
    </li>
  );
}

export default memo(Todo);

//mounting
//update
//unmounting

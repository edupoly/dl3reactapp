//code for navbar component
import { useState } from "react";

function Navbar(props) {
  var [uname, setUname] = useState("Praveen");
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "10px 100px",
        backgroundColor: "black",
        color: "white",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <span style={{ fontSize: "4em" }}>&#128248;</span>
        <h1>
          {uname} {props.children} {props.a} {props.b}
        </h1>
      </div>
      <span
        style={{
          fontSize: "4em",
          border: "1px solid lightgray",
          borderRadius: "5px",
        }}
      >
        &#9776;
      </span>
    </div>
  );
}

export default Navbar;

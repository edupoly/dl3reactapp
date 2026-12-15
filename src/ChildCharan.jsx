import React from "react";

function ChildCharan(props) {
  var [x, setX] = React.useState("Godfather");
  return (
    <div className="mybox">
      <h3>Ram Charan Tej</h3>
      <input type="text" id="d1" />
      <button
        onClick={() => {
          props.abc(document.getElementById("d1").value);
        }}
      >
        Send to Appa
      </button>
    </div>
  );
}

export default ChildCharan;

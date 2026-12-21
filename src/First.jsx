import React from "react";
import Second from "./Second";
import Cousin from "./Cousin";

function First(props) {
  return (
    <div className="mybox">
      <h1>First</h1>
      <Second n={props.n}></Second>
    </div>
  );
}

export default First;

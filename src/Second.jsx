import React, { useContext } from "react";
import Third from "./Third";
import UserContext from "./UserContext";

function Second(props) {
  var { gender } = useContext(UserContext);
  return (
    <div className="mybox">
      <h1>Second {gender}</h1>
      <Third n={props.n}></Third>
    </div>
  );
}

export default Second;

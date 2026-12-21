import React, { useContext } from "react";
import UserContext from "./UserContext";

function Fourth(props) {
  var { email, abc } = useContext(UserContext);
  return (
    <div className="mybox">
      <h1>Fourth {props.n} </h1>
      <h4>{email}</h4>
      <button
        onClick={() => {
          abc();
        }}
      >
        Click here
      </button>
    </div>
  );
}

export default Fourth;

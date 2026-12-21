import React, { useContext } from "react";
import Fourth from "./Fourth";
import UserContext from "./UserContext";

function Third(props) {
  var x = useContext(UserContext);
  console.log(x);
  return (
    <div className="mybox">
      <h1>Third {x.email}</h1>
      <Fourth n={props.n}></Fourth>
    </div>
  );
}

export default Third;

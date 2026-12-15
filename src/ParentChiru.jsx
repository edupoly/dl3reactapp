import { useState } from "react";
import ChildCharan from "./ChildCharan";

function ParentChiru() {
  var [x, setX] = useState("");
  function abc(b) {
    setX(b);
  }
  return (
    <div className="mybox">
      <h1>Chiranjeevi {x}</h1>
      <ChildCharan abc={abc}></ChildCharan>
    </div>
  );
}

export default ParentChiru;

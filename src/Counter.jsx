import React from "react";

function Counter(props) {
  var [count, setCount] = React.useState(+props.children);
  function inc() {
    setCount(count + props.i);
  }
  function dec() {
    setCount(count - props.i);
  }
  return (
    <div className="mybox">
      <h1>Counter:{count}</h1>
      <button
        onClick={() => {
          inc();
        }}
      >
        Inc
      </button>
      <button
        onClick={() => {
          dec();
        }}
      >
        Dec
      </button>
    </div>
  );
}

export default Counter;

import { useDispatch, useSelector } from "react-redux";
import { incrementCount, decrementCount } from "./CounterSlice";
function Counter() {
  var { count } = useSelector((state) => state.counterR);
  var dispatch = useDispatch();
  console.log(count);
  return (
    <div className="mybox">
      <h1>Counter:{count}</h1>
      <button
        onClick={() => {
          dispatch(incrementCount());
        }}
      >
        Inc
      </button>
      <button
        onClick={() => {
          dispatch(decrementCount());
        }}
      >
        Dec
      </button>
    </div>
  );
}

export default Counter;

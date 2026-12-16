import { useEffect } from "react";
import Todolist from "./Todolist";

function App() {
  console.log("App component loading starts");
  useEffect(() => {
    console.log("App component mounted");
  }, []);
  return (
    <div className="mybox">
      <i>Hello App</i>
      <Todolist></Todolist>
    </div>
  );
}

export default App;

import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

function App() {
  return (
    <div className="mybox">
      <Navbar />
      <Outlet></Outlet>
    </div>
  );
}

export default App;

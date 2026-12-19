import { Link, Outlet } from "react-router-dom";

Link;
function App() {
  return (
    <div className="mybox">
      <ul>
        <li>
          <Link to="/home">Home</Link>
        </li>
        <li>
          <Link to="/aboutus">Aboutus</Link>
        </li>
        <li>
          <Link to="/contactus">Contactus</Link>
        </li>
        <li>
          <Link to="/products">Products</Link>
        </li>
        <li>
          <Link to="/recipes">Recipes</Link>
        </li>
      </ul>
      <Outlet></Outlet>
    </div>
  );
}

export default App;

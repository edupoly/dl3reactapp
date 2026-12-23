import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "./CartContext";
function Navbar() {
  var { cartItems } = useContext(CartContext);

  return (
    <div
      className="mybox"
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <ul
        style={{
          padding: "10px",
          display: "flex",
          listStyleType: "none",
          gap: "20px",
        }}
      >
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
      <h1>
        <Link to="/cart">Cart ({cartItems.length})</Link>
      </h1>
    </div>
  );
}

export default Navbar;

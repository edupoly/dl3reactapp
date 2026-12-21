import { useContext } from "react";
import { CartContext } from "./CartContext";
import { Link } from "react-router-dom";
function Navbar() {
  var { cart, setCart } = useContext(CartContext);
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
          padding: "0px",
          listStyle: "none",
          display: "flex",
          gap: "10px",
          fontSize: "20px",
        }}
      >
        <li>
          <Link to="/home" className="nounderline">
            Home
          </Link>
        </li>
        <li>
          <Link to="/aboutus" className="nounderline">
            Aboutus
          </Link>
        </li>
        <li>
          <Link to="/contactus" className="nounderline">
            Contactus
          </Link>
        </li>
        <li>
          <Link to="/products" className="nounderline">
            Products
          </Link>
        </li>
        <li>
          <Link to="/recipes" className="nounderline">
            Recipes
          </Link>
        </li>
      </ul>
      <h2>Cart:{cart.length}</h2>
    </div>
  );
}

export default Navbar;

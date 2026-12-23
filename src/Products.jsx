import { useEffect, useState } from "react";

import { useContext } from "react";
import { CartContext } from "./CartContext";

function Products() {
  var [allproducts, setAllProducts] = useState(null);
  var { cartItems, setCartItems } = useContext(CartContext);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => setAllProducts([...data.products]));
  }, []);
  function isInCart(productId) {
    return cartItems.some((item) => item.id === productId);
  }
  return (
    <div className="mybox">
      <ul
        style={{
          padding: "10px",
          display: "flex",
          listStyleType: "none",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        {allproducts?.map((prod) => {
          return (
            <li
              key={prod.id}
              style={{ border: "1px solid black", padding: "10px" }}
            >
              <div>
                <h3>{prod.title}</h3>
                <p>${prod.price.toFixed(2)}</p>
                <img src={prod.thumbnail} alt={prod.title} width="100px" />
                {!isInCart(prod.id) && (
                  <button
                    onClick={() => {
                      setCartItems([...cartItems, { ...prod, quantity: 1 }]);
                    }}
                  >
                    Add to Cart
                  </button>
                )}
                {isInCart(prod.id) && <button>Goto Cart</button>}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default Products;

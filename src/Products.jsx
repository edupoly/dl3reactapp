import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "./CartContext";

function Products() {
  var [allproducts, setAllProducts] = useState(null);
  var { cart, setCart } = useContext(CartContext);
  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => setAllProducts([...data.products]));
  }, []);

  return (
    <div className="mybox">
      <ul
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          justifyContent: "space-evenly",
        }}
      >
        {allproducts?.map((prod, i) => {
          return (
            <li
              key={i}
              style={{
                width: "200px",
                display: "flex",
                flexDirection: "column",
                border: "1px solid lightgray",
                alignItems: "center",
                padding: "10px",
              }}
            >
              <Link to={`/productDetails/${prod.id}`}>{prod.title}</Link>
              <img src={prod.thumbnail} style={{ width: "100%" }} alt="" />
              <button
                onClick={() => {
                  setCart([...cart, { ...prod }]);
                }}
              >
                Add To Cart
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default Products;

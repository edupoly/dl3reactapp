import { useEffect, useState } from "react";
import Product from "./Product";

function Products() {
  var [allproducts, setAllProduct] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => setAllProduct([...data.products]));
  }, []);

  return (
    <div className="mybox">
      <h1>Products</h1>
      <ul
        style={{
          listStyle: "none",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-evenly",
        }}
      >
        {allproducts?.map((prod) => {
          return <Product prod={prod}></Product>;
        })}
      </ul>
    </div>
  );
}

export default Products;

import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Products() {
  var [allproducts, setAllProducts] = useState(null);
  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => setAllProducts([...data.products]));
  }, []);

  return (
    <div className="mybox">
      <ul>
        {allproducts?.map((prod) => {
          return (
            <li>
              <Link to={`/productDetails/${prod.id}`}>{prod.title}</Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default Products;

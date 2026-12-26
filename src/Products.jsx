import {
  useGetAllProductsQuery,
  useAddToCartMutation,
} from "./services/productsapi.js";
import { useSelector } from "react-redux";

function Products() {
  var { isLoading, data } = useGetAllProductsQuery();
  var { user } = useSelector((state) => state.userR);
  var [addToCartFn] = useAddToCartMutation();
  return (
    <div className="mybox">
      <h1>Products {isLoading && <span>Loading...</span>}</h1>
      <ul>
        {data?.products?.map((product) => (
          <li key={product.id}>
            {product.title} - {product.price}
            <button
              onClick={() => {
                addToCartFn({
                  productId: product.id,
                  quantity: 1,
                  token: user.token,
                });
              }}
            >
              Add To Cart
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Products;

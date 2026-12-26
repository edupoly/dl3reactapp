import { useGetUserCartQuery } from "./services/productsapi";
import { useSelector } from "react-redux";
import { useEffect } from "react";
import { updateCartItems } from "./auth/userSlice";
function Cart() {
  var { user } = useSelector((state) => state.userR);
  var { isLoading, data } = useGetUserCartQuery(user.token);
  useEffect(() => {
    updateCartItems(data);
  }, [data]);
  return (
    <div>
      <h1>Cart</h1>
      <ul>
        {data?.map(({ product }) => (
          <li key={product.id}>
            <h2>{product.name}</h2>
            <p>{product.description}</p>
            <p>Price: ${product.price}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Cart;

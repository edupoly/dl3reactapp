import { useContext } from "react";
import { CartContext } from "./CartContext";
function Cart() {
  var { cartItems, setCartItems } = useContext(CartContext);
  function incQuantity(productId) {
    setCartItems((cartItems) => {
      return cartItems.map((item) => {
        if (item.id === productId.id) {
          return { ...item, quantity: item.quantity + 1 };
        }
        return item;
      });
    });
  }
  function decQuantity(productId) {
    setCartItems((cartItems) => {
      return cartItems.map((item) => {
        if (item.id === productId.id) {
          return { ...item, quantity: item.quantity - 1 };
        }
        return item;
      });
    });
  }
  return (
    <div>
      <h1>Cart</h1>
      <ul>
        {cartItems?.map((item) => (
          <li
            key={item.id}
            style={{
              border: "1px solid black",
              padding: "10px",
              display: "flex",
              gap: "20px",
              alignItems: "center",
            }}
          >
            <h3>{item.title}</h3>
            <p>${item.price.toFixed(2)}</p>
            <button
              onClick={() => {
                incQuantity(item);
              }}
            >
              +
            </button>
            <p>Quantity: {item.quantity}</p>
            <button
              onClick={() => {
                decQuantity(item);
              }}
            >
              -
            </button>
            <button
              onClick={() => {
                setCartItems(cartItems.filter((i) => i.id !== item.id));
              }}
            >
              Remove from Cart
            </button>
          </li>
        ))}
      </ul>
      <h1
        style={{
          marginTop: "20px",
          display: "flex",
          gap: "10px",
          justifyContent: "end",
        }}
      >
        Total:
        {cartItems.reduce((a, b) => {
          return a + b.price * b.quantity;
        }, 0)}
      </h1>
    </div>
  );
}

export default Cart;

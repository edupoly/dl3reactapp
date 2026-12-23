import React from "react";
import { CartContext } from "./CartContext";
function CartContextProvider({ children }) {
  var [cartItems, setCartItems] = React.useState([]);
  return (
    <CartContext.Provider value={{ cartItems, setCartItems }}>
      {children}
    </CartContext.Provider>
  );
}

export default CartContextProvider;

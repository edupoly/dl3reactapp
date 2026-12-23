import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Aboutus from "./Aboutus.jsx";
import Contactus from "./Contactus.jsx";
import Home from "./Home.jsx";
import Products from "./Products.jsx";
import ProductDetails from "./ProductDetails.jsx";
import Recipes from "./Recipes.jsx";
import RecipeDetails from "./RecipeDetails.jsx";
import CartContextProvider from "./CartContextProvider.jsx";
import Cart from "./Cart.jsx";
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/aboutus",
        element: <Aboutus></Aboutus>,
      },
      {
        path: "/contactus",
        element: <Contactus></Contactus>,
      },
      {
        path: "/home",
        element: <Home></Home>,
      },
      {
        path: "/products",
        element: <Products></Products>,
      },
      {
        path: "/productDetails/:id",
        element: <ProductDetails></ProductDetails>,
      },
      {
        path: "/cart",
        element: <Cart></Cart>,
      },
      {
        path: "/recipes",
        element: <Recipes></Recipes>,
        children: [
          {
            path: "/recipes/recipeDetails/:id",
            element: <RecipeDetails></RecipeDetails>,
          },
        ],
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <CartContextProvider>
    <RouterProvider router={router}></RouterProvider>
  </CartContextProvider>,
);

import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import UserCtxtProvider from "./UserCtxtProvider.jsx";

createRoot(document.getElementById("root")).render(
  <UserCtxtProvider>
    <App />
  </UserCtxtProvider>,
);

import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom"; 
import "./index.css";
import App from "./App.jsx";
import { ProductProvider } from "./ProductContext.jsx";
import { CartProvider } from "./CartContext.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
  <ProductProvider>
    <CartProvider>
    <App />
    </CartProvider>
  </ProductProvider>
  </BrowserRouter>
);
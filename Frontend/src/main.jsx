import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import './index.css'
import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";
import { AdminAuthProvider } from "./context/AdminAuthContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
    <CartProvider>
      <AdminAuthProvider>
      <App />
      </AdminAuthProvider>
    </CartProvider>
    </AuthProvider>
  </React.StrictMode>
);

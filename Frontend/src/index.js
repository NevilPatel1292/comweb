import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import App from "./App";
import Home2new from "./Home2new";
import Product1 from "./Product1";
import Login from "./Login";
import Register from "./Register";
import Cart from "./Cart";

import AdminLogin from "./AdminLogin";
import AdminLayout from "./AdminLayout";
import AdminHome from "./AdminHome";
import AdminAddProduct from "./AdminAddProduct";
import AdminProducts from "./AdminProducts";

import { CartProvider } from "./CartContext";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import "bootstrap/dist/css/bootstrap.min.css";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<BrowserRouter> <CartProvider> <Routes>

  ```
  {/* Main Website Layout */}
  <Route path="/" element={<App />}>

    <Route index element={<Home2new />} />

    <Route path="product/:id" element={<Product1 />} />

    <Route path="login" element={<Login />} />

    <Route path="register" element={<Register />} />

    <Route path="cart" element={<Cart />} />

  </Route>

  {/* Admin Login */}
  <Route path="/admin-login" element={<AdminLogin />} />

  {/* Admin Panel */}
  <Route path="/admin" element={<AdminLayout />}>
    <Route index element={<AdminHome />} />
    <Route path="add-product" element={<AdminAddProduct />} />
    <Route path="products" element={<AdminProducts />} />
  </Route>

</Routes>

  <ToastContainer
    position="top-right"
    autoClose={2000}
    theme="dark"
  />

</CartProvider>
  ```

</BrowserRouter>
);

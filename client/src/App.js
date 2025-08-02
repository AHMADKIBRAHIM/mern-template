import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import ProductList from "./ProductList";
import AddProduct from "./AddProduct";
import Dashboard from "./Dashboard";
import Login from "./Login";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "./store/authSlice";


function App() {
  // داخل App component:
const isAdmin = useSelector((state) => state.auth.isAdmin);
const dispatch = useDispatch();
  return (
    <Router>
      <nav style={{ padding: "20px", borderBottom: "1px solid #ccc" }}>
        <Link to="/" style={{ marginRight: "20px" }}>🛍️ Products</Link>
        <Link to="/add">➕ Add Product</Link>
        <Link to="/dashboard" style={{ marginLeft: "20px" }}>📊 Dashboard</Link>
        <Link to="/login" style={{ marginLeft: "20px" }}>🔐 Login</Link>
        
{isAdmin && (
  <button
    onClick={() => {
      dispatch(logout());
      window.location.href = "/login";
    }}
    style={{ marginLeft: "20px" }}
  >
    🚪 Logout
  </button>
)}


      </nav>

      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/add" element={<AddProduct />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />


      </Routes>
    </Router>
  );
}

export default App;

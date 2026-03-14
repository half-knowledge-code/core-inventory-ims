import { BrowserRouter, Routes, Route, NavLink, Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/product";
import Receipts from "./pages/Receipts";
import Deliveries from "./pages/Deliveries";
import MoveHistory from "./pages/MoveHistory";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import "./App.css";
 
function Layout() {
  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };
 
  return (
    <div style={{ display: "flex" }}>
      <nav className="sidebar">
        <div className="logo">
          <div className="logo-icon">📦</div>
          <span className="logo-text">CoreInventory</span>
        </div>
 
        <ul>
          <li>
            <NavLink to="/" end className={({ isActive }) => isActive ? "active" : ""}>
              <span className="icon">🏠</span>
              <span>Dashboard</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/products" className={({ isActive }) => isActive ? "active" : ""}>
              <span className="icon">📦</span>
              <span>Products</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/receipts" className={({ isActive }) => isActive ? "active" : ""}>
              <span className="icon">📥</span>
              <span>Receipts</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/deliveries" className={({ isActive }) => isActive ? "active" : ""}>
              <span className="icon">📤</span>
              <span>Deliveries</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/history" className={({ isActive }) => isActive ? "active" : ""}>
              <span className="icon">📊</span>
              <span>Move History</span>
            </NavLink>
          </li>
        </ul>
 
        <div className="sidebar-footer">
          <button onClick={logout}>
            <span className="icon">🚪</span>
            <span>Logout</span>
          </button>
        </div>
      </nav>
 
      <div className="main">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/products" element={<Products />} />
          <Route path="/receipts" element={<Receipts />} />
          <Route path="/deliveries" element={<Deliveries />} />
          <Route path="/history" element={<MoveHistory />} />
        </Routes>
      </div>
    </div>
  );
}
 
function App() {
  const token = localStorage.getItem("token");
 
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/*" element={token ? <Layout /> : <Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}
 
export default App;
import { useEffect, useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  CartesianGrid, ResponsiveContainer
} from "recharts";
 
function Dashboard() {
  const [products, setProducts] = useState([]);
 
  const fetchProducts = () => {
    fetch("http://localhost:5000/api/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  };
 
  useEffect(() => { fetchProducts(); }, []);
 
  const lowStock = products.filter(p => p.quantity > 0 && p.quantity < 5).length;
  const outOfStock = products.filter(p => p.quantity === 0).length;
 
  return (
    <>
      <div className="topbar">
        <div className="topbar-left">
          <h1>Dashboard</h1>
          <p>Welcome back — here's what's happening today</p>
        </div>
      </div>
 
      {/* 4 cards in one horizontal row */}
      <div className="stats" style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "16px",
        marginBottom: "28px"
      }}>
        <div className="card">
          <div className="card-label">Total Products</div>
          <div className="card-value">{products.length}</div>
          <div className="card-badge success">📦 In system</div>
        </div>
        <div className="card">
          <div className="card-label">Low Stock</div>
          <div className="card-value">{lowStock}</div>
          <div className="card-badge warn">⚠️ Need restock</div>
        </div>
        <div className="card">
          <div className="card-label">Out of Stock</div>
          <div className="card-value">{outOfStock}</div>
          <div className="card-badge danger">❌ Critical</div>
        </div>
        <div className="card">
          <div className="card-label">Healthy Stock</div>
          <div className="card-value">{products.filter(p => p.quantity >= 5).length}</div>
          <div className="card-badge success">✅ Good</div>
        </div>
      </div>
 
      {/* Chart grows taller as more products are added */}
      <div className="analytics">
        <h3>Inventory Analytics</h3>
        <ResponsiveContainer width="100%" height={Math.max(300, products.length * 45)}>
          <BarChart data={products} margin={{ top: 10, right: 30, left: 0, bottom: 60 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e2d45" />
            <XAxis
              dataKey="name"
              stroke="#475569"
              tick={{ fill: "#94a3b8", fontSize: 12 }}
              angle={-35}
              textAnchor="end"
              interval={0}
            />
            <YAxis stroke="#475569" tick={{ fill: "#94a3b8", fontSize: 12 }} />
            <Tooltip
              contentStyle={{
                background: "#1a2235",
                border: "1px solid #1e2d45",
                borderRadius: "10px",
                color: "#f1f5f9"
              }}
            />
            <Bar dataKey="quantity" fill="#6366f1" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </>
  );
}
 
export default Dashboard;
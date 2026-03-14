import { useEffect, useState } from "react";
import * as XLSX from "xlsx";
 
function Products() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
 
  const fetchProducts = () => {
    fetch("http://localhost:5000/api/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  };
 
  useEffect(() => { fetchProducts(); }, []);
 
  const addProduct = async () => {
    if (!name || !quantity) {
      alert("Please enter product name and quantity");
      return;
    }
    await fetch("http://localhost:5000/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, quantity: Number(quantity) })
    });
    setName("");
    setQuantity("");
    fetchProducts();
  };
 
  const deleteProduct = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    await fetch(`http://localhost:5000/api/products/${id}`, {
      method: "DELETE"
    });
    fetchProducts();
  };
 
  // Filter + Search logic
  const filtered = products
    .filter(p => {
      if (filter === "low") return p.quantity > 0 && p.quantity < 5;
      if (filter === "out") return p.quantity === 0;
      if (filter === "healthy") return p.quantity >= 5;
      return true;
    })
    .filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
 
  // Excel Download
  const downloadExcel = () => {
    const data = products.map(p => ({
      "Product Name": p.name,
      "Quantity": p.quantity,
      "Status": p.quantity === 0 ? "Out of Stock" : p.quantity < 5 ? "Low Stock" : "Healthy",
      "ID": p._id
    }));
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Products");
    XLSX.writeFile(wb, "CoreInventory_Products.xlsx");
  };
 
  return (
    <>
      <div className="topbar">
        <div className="topbar-left">
          <h1>Products</h1>
          <p>Manage your inventory items</p>
        </div>
        <button onClick={downloadExcel} style={{
          background: "linear-gradient(135deg,#10b981,#059669)",
          boxShadow: "0 4px 14px rgba(16,185,129,0.3)",
          display: "flex", alignItems: "center", gap: "8px"
        }}>
          📥 Download Excel
        </button>
      </div>
 
      {/* Add Product Form */}
      <div className="form">
        <input
          placeholder="Product name..."
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Quantity"
          value={quantity}
          onChange={e => setQuantity(e.target.value)}
          style={{ maxWidth: "140px" }}
        />
        <button onClick={addProduct}>+ Add Product</button>
      </div>
 
      {/* Search + Filter Bar */}
      <div style={{
        display: "flex", gap: "12px", marginBottom: "20px",
        flexWrap: "wrap", alignItems: "center"
      }}>
        {/* Search */}
        <div style={{ position: "relative", flex: 1, minWidth: "200px" }}>
          <span style={{
            position: "absolute", left: "14px", top: "50%",
            transform: "translateY(-50%)", fontSize: "16px", pointerEvents: "none"
          }}>🔍</span>
          <input
            placeholder="Search products..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ paddingLeft: "42px", width: "100%", background: "var(--bg-card)" }}
          />
        </div>
 
        {/* Filter Buttons */}
        {[
          { key: "all", label: "All", color: "#6366f1" },
          { key: "healthy", label: "✅ Healthy", color: "#10b981" },
          { key: "low", label: "⚠️ Low Stock", color: "#f59e0b" },
          { key: "out", label: "❌ Out of Stock", color: "#f43f5e" },
        ].map(f => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            style={{
              background: filter === f.key
                ? `linear-gradient(135deg,${f.color},${f.color}cc)`
                : "transparent",
              border: `1px solid ${f.color}55`,
              color: filter === f.key ? "#fff" : f.color,
              boxShadow: filter === f.key ? `0 4px 14px ${f.color}44` : "none",
              padding: "10px 18px",
              fontSize: "14px"
            }}
          >
            {f.label}
          </button>
        ))}
      </div>
 
      {/* Results count */}
      <div className="section-title">
        Product List
        <span style={{
          fontSize: "13px", fontWeight: 500,
          color: "var(--accent)", marginLeft: "4px",
          textTransform: "none", letterSpacing: 0
        }}>
          ({filtered.length} items)
        </span>
      </div>
 
      {filtered.length === 0 && (
        <p style={{ color: "var(--text-muted)", padding: "20px 0" }}>
          {search ? `No results for "${search}"` : "No products found."}
        </p>
      )}
 
      {filtered.map(p => (
        <div key={p._id} className="product-card">
          <div>
            <div className="product-card-name">{p.name}</div>
            <div className="product-card-sku">ID: {p._id?.slice(-6)}</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            {p.quantity === 0 && <span className="out-of-stock-tag">Out of Stock</span>}
            {p.quantity > 0 && p.quantity < 5 && <span className="low-stock-tag">Low Stock</span>}
            <div className="product-card-qty">{p.quantity}</div>
            <button
              className="danger"
              onClick={() => deleteProduct(p._id)}
              style={{ padding: "7px 14px", fontSize: "13px", boxShadow: "none" }}
            >
              🗑 Delete
            </button>
          </div>
        </div>
      ))}
    </>
  );
}
 
export default Products;
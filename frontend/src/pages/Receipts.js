import { useEffect, useState } from "react";
 
function Receipts() {
  const [products, setProducts] = useState([]);
 
  const fetchProducts = () => {
    fetch("http://localhost:5000/api/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  };
 
  useEffect(() => { fetchProducts(); }, []);
 
  const stockIn = async (product) => {
    await fetch(`http://localhost:5000/api/products/${product._id}/stockin`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ quantity: 5 })
    });
    fetchProducts();
  };
 
  return (
    <>
      <div className="topbar">
        <div className="topbar-left">
          <h1>Receipts</h1>
          <p>Stock In — receive incoming inventory</p>
        </div>
      </div>
 
      <div className="section-title">Receive Products</div>
 
      {products.length === 0 && (
        <p style={{ color: "var(--text-muted)", padding: "20px 0" }}>No products available</p>
      )}
 
      {products.map(p => (
        <div key={p._id} className="product-card">
          <div>
            <div className="product-card-name">{p.name}</div>
            <div className="product-card-sku">Current stock</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            {p.quantity === 0 && <span className="out-of-stock-tag">Out of Stock</span>}
            {p.quantity > 0 && p.quantity < 5 && <span className="low-stock-tag">Low Stock</span>}
            <div className="product-card-qty">{p.quantity}</div>
            <div className="product-card-actions">
              <button onClick={() => stockIn(p)}>+ Receive 5</button>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
 
export default Receipts;
import { useEffect, useState } from "react";
 
function Deliveries() {
  const [products, setProducts] = useState([]);
 
  const fetchProducts = () => {
    fetch("http://localhost:5000/api/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  };
 
  useEffect(() => { fetchProducts(); }, []);
 
  const stockOut = async (product) => {
    if (product.quantity <= 0) {
      alert("Product already out of stock");
      return;
    }
    await fetch(`http://localhost:5000/api/products/${product._id}/stockout`, {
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
          <h1>Deliveries</h1>
          <p>Stock Out — dispatch outgoing inventory</p>
        </div>
      </div>
 
      <div className="section-title">Deliver Products</div>
 
      {products.length === 0 && (
        <p style={{ color: "var(--text-muted)", padding: "20px 0" }}>No products available</p>
      )}
 
      {products.map(p => (
        <div key={p._id} className="product-card">
          <div>
            <div className="product-card-name">{p.name}</div>
            <div className="product-card-sku">Available to dispatch</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            {p.quantity === 0 && <span className="out-of-stock-tag">Out of Stock</span>}
            {p.quantity > 0 && p.quantity < 5 && <span className="low-stock-tag">Low Stock</span>}
            <div className="product-card-qty">{p.quantity}</div>
            <div className="product-card-actions">
              <button
                className="danger"
                onClick={() => stockOut(p)}
                disabled={p.quantity === 0}
                style={{ opacity: p.quantity === 0 ? 0.4 : 1, cursor: p.quantity === 0 ? "not-allowed" : "pointer" }}
              >
                − Deliver 5
              </button>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
 
export default Deliveries;
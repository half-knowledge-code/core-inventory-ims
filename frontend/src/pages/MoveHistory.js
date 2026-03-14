import { useEffect, useState } from "react";
 
function MoveHistory() {
  const [moves, setMoves] = useState([]);
 
  const fetchMoves = () => {
    fetch("http://localhost:5000/api/moves")
      .then(res => res.json())
      .then(data => setMoves(data));
  };
 
  useEffect(() => { fetchMoves(); }, []);
 
  return (
    <>
      <div className="topbar">
        <div className="topbar-left">
          <h1>Move History</h1>
          <p>All stock in / out movements</p>
        </div>
      </div>
 
      <div className="analytics">
        <div className="section-title">Stock Movements</div>
 
        {moves.length === 0 && (
          <p style={{ color: "var(--text-muted)", padding: "10px 0" }}>No stock movements yet</p>
        )}
 
        {moves.map(m => (
          <div key={m._id} className="product-card">
            <div>
              <div className="product-card-name">{m.productName}</div>
              <div className="product-card-sku">{new Date(m.date).toLocaleString()}</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              <span className={m.type === "stockin" ? "card-badge success" : "card-badge danger"}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "5px",
                  fontSize: "12px",
                  fontWeight: 500,
                  padding: "4px 10px",
                  borderRadius: "99px",
                  background: m.type === "stockin" ? "rgba(16,185,129,0.12)" : "rgba(244,63,94,0.12)",
                  color: m.type === "stockin" ? "var(--accent-success)" : "var(--accent-danger)"
                }}>
                {m.type === "stockin" ? "📥 Stock In" : "📤 Stock Out"}
              </span>
              <div className="product-card-qty">{m.quantity}</div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
 
export default MoveHistory;
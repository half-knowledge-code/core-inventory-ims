import { useState } from "react";
import { Link } from "react-router-dom";
 
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
 
  const login = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (data.token) {
        localStorage.setItem("token", data.token);
        window.location.href = "/";
      } else {
        alert("Login failed — check your credentials");
      }
    } catch (err) {
      console.log(err);
    }
  };
 
  const handleKey = (e) => { if (e.key === "Enter") login(); };
 
  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-logo">📦</div>
        <h2>CoreInventory</h2>
        <p>Sign in to your account</p>
 
        <input
          placeholder="Email address"
          value={email}
          onChange={e => setEmail(e.target.value)}
          onKeyDown={handleKey}
          type="email"
        />
        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          onKeyDown={handleKey}
        />
 
        <button onClick={login} style={{ width: "100%", marginTop: "4px" }}>
          Sign In →
        </button>
 
        <p style={{ textAlign: "center", fontSize: "13px", color: "var(--text-muted)" }}>
          No account?{" "}
          <Link to="/signup" style={{ color: "var(--accent)", fontWeight: 600, textDecoration: "none" }}>
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
}
 
export default Login;
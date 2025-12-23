// src/components/Login.jsx
import React, { useState } from "react";
import { login } from "../api/authApi";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("test@gmail.com");
  const [password, setPassword] = useState("1234");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErr("");
    try {
      const res = await login(email, password);
      if (res.success) {
        onLogin(res.user);
      } else {
        setErr(res.message || "Invalid credentials");
      }
    } catch (err) {
      setErr("Network error");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card" style={{ maxWidth: 420, margin: 12 }}>
      <h3>Login</h3>
      <form onSubmit={submit}>
        <div className="form-row"><input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" /></div>
        <div className="form-row"><input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" /></div>
        <div className="form-actions">
          <button className="btn" type="submit" disabled={loading}>{loading ? "Signing..." : "Login"}</button>
        </div>
        {err && <div style={{color:"salmon", marginTop:8}}>{err}</div>}
      </form>
      <div style={{fontSize:12, color:"#94a3b8", marginTop:8}}>
        Use <strong>test@gmail.com</strong> / <strong>1234</strong>
      </div>
    </div>
  );
}

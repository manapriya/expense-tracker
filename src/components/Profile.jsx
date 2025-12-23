// src/components/Profile.jsx
import React, { useState, useEffect } from "react";
import { me, updateProfile } from "../api/authApi";

export default function Profile({ onLogout }) {
  const [user, setUser] = useState(null);
  const [name, setName] = useState("");

  const load = async () => {
    try {
      const u = await me();
      setUser(u);
      setName(u.name || "");
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { load(); }, []);

  const save = async () => {
    try {
      const res = await updateProfile({ name });
      setUser(res);
      alert("Saved");
    } catch (err) { console.error(err); alert("Save failed"); }
  };

  const logout = () => {
    localStorage.removeItem("token");
    onLogout();
  };

  if (!user) return <div className="card"><div>Loading...</div></div>;
  return (
    <div className="card">
      <h3>Profile</h3>
      <div style={{ marginBottom: 8 }}>
        <div style={{ fontSize: 13 }}>Email</div>
        <div style={{ color: "#94a3b8" }}>{user.email}</div>
      </div>
      <div style={{ marginBottom: 8 }}>
        <div style={{ fontSize: 13 }}>Name</div>
        <input value={name} onChange={e => setName(e.target.value)} />
      </div>
      <div className="form-actions">
        <button className="btn ghost" onClick={logout}>Logout</button>
        <button className="btn" onClick={save}>Save</button>
      </div>
    </div>
  );
}

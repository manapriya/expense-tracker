// src/api/authApi.js
const BASE = import.meta.env.VITE_API_BASE || "http://localhost:5001/api";

export const login = async (email, password) => {
  const res = await fetch(`${BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) return { success: false, message: "Login failed" };
  return res.json();
};

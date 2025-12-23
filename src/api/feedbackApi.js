// src/api/feedbackApi.js
const BASE = import.meta.env.VITE_API_BASE || "http://localhost:5001/api";

export const submitFeedback = async (payload) => {
  const res = await fetch(`${BASE}/feedback`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) return null;
  return res.json();
};

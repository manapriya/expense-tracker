// src/api/expenseApi.js
const BASE = import.meta.env.VITE_API_BASE || "http://localhost:5001/api/expenses";

export const fetchExpenses = async () => {
  const res = await fetch(BASE);
  if (!res.ok) return [];
  return res.json();
};

export const createExpense = async (payload) => {
  const res = await fetch(BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) return null;
  return res.json();
};

export const deleteExpense = async (id) => {
  const res = await fetch(`${BASE}/${id}`, { method: "DELETE" });
  return res.ok;
};

export const fetchSummary = async () => {
  const res = await fetch(`${BASE}/summary`);
  if (!res.ok) return { byCategory: [], monthly: [] };
  return res.json();
};

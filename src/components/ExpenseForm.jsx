// src/components/ExpenseForm.jsx
import React, { useState } from "react";

const categories = ["Food","Transport","Shopping","Bills","Entertainment","Other"];

export default function ExpenseForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState(new Date().toISOString().slice(0,10));
  const [description, setDescription] = useState("");
  const [msg, setMsg] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    if (!title || !amount || !category || !date) return setMsg("Please fill required fields");
    const payload = { title, amount: Number(amount), category, date, description };
    const created = await onAdd(payload);
    if (created) {
      setMsg(`Saved — you spent ₹${created.amount.toFixed(2)}`);
      // reset
      setTitle(""); setAmount(""); setCategory("Food"); setDescription("");
      // clear message after 3s
      setTimeout(()=>setMsg(""),3000);
    } else {
      setMsg("Save failed");
    }
  };

  return (
    <div className="card">
      <h3>Add New Expense</h3>
      <form onSubmit={submit}>
        <div className="form-row">
          <input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
          <input placeholder="Amount" type="number" value={amount} onChange={e=>setAmount(e.target.value)} />
        </div>
        <div className="form-row">
          <select value={category} onChange={e=>setCategory(e.target.value)}>
            {categories.map(c=> <option key={c} value={c}>{c}</option>)}
          </select>
          <input type="date" value={date} onChange={e=>setDate(e.target.value)} />
        </div>
        <div style={{marginBottom:8}}>
          <input placeholder="Description (optional)" value={description} onChange={e=>setDescription(e.target.value)} />
        </div>
        <div className="form-actions">
          <button type="submit" className="btn">Add Expense</button>
        </div>
        {msg && <div style={{marginTop:8, color:"#ffd166"}}>{msg}</div>}
      </form>
    </div>
  );
}

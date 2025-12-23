// src/App.jsx
import React, { useEffect, useState } from "react";
import Login from "./components/Login";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import ExpensePieChart from "./components/ExpensePieChart";
import ReportChart from "./components/ReportChart";
import FeedbackForm from "./components/FeedbackForm";
import { fetchExpenses, createExpense, deleteExpense, fetchSummary } from "./api/expenseApi";

export default function App() {
  const [user, setUser] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [budget, setBudget] = useState(() => {
    const b = localStorage.getItem("monthly_budget");
    return b ? Number(b) : 0;
  });
  const [summary, setSummary] = useState({ byCategory: [], monthly: [] });
  const [message, setMessage] = useState("");

  const load = async () => {
    const ex = await fetchExpenses();
    setExpenses(ex || []);
    const s = await fetchSummary();
    if (s) setSummary(s);
  };

  useEffect(()=>{ if (user) load(); }, [user]);

  const handleAdd = async (payload) => {
    const created = await createExpense(payload);
    if (created) {
      await load();
      // compute monthly total and compare to budget
      if (budget > 0) {
        const thisMonthKey = `${new Date(payload.date).getFullYear()}-${String(new Date(payload.date).getMonth()+1).padStart(2,"0")}`;
        const monthlyTotal = (summary.monthly || []).reduce((acc,m) => {
          const key = `${m._id?.year || m.month?.split("-")[0]}-${String(m._id?.month || m.month?.split("-")[1]).padStart(2,"0")}`;
          return acc + (key === thisMonthKey ? m.total : 0);
        }, 0) + Number(payload.amount || 0);

        if (monthlyTotal > budget) {
          setMessage(`⚠ You exceeded your budget by ₹${(monthlyTotal - budget).toFixed(2)}`);
        } else {
          setMessage(`Saved — you spent ₹${Number(payload.amount).toFixed(2)}`);
        }
        setTimeout(()=>setMessage(""),4000);
      } else {
        setMessage(`Saved — you spent ₹${Number(payload.amount).toFixed(2)}`);
        setTimeout(()=>setMessage(""),3000);
      }
      return created;
    }
    return null;
  };

  const handleDelete = async (id) => {
    await deleteExpense(id);
    await load();
  };

  const setNewBudget = (val) => {
    const n = Number(val || 0);
    localStorage.setItem("monthly_budget", n);
    setBudget(n);
  };

  if (!user) {
    return (
      <div className="app">
        <header className="header"><h1>Expense Tracker</h1></header>
        <main className="container" style={{maxWidth:900}}>
          <section className="left">
            <Login onLogin={(u)=>setUser(u)} />
            <div className="card">
              <h3>Quick info</h3>
              <p style={{color:"#94a3b8"}}>Login with test@gmail.com / 1234 to see your dashboard.</p>
            </div>
          </section>
          <aside className="right">
            <ExpensePieChart expenses={[]} />
            <ReportChart expenses={[]} />
          </aside>
        </main>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Welcome, {user.name}</h1>
        <div style={{position:"absolute", right:20, top:20}}>
          <button className="btn ghost" onClick={() => { setUser(null); setExpenses([]); }}>Logout</button>
        </div>
      </header>

      <main className="container">
        <section className="left">
          <div className="card">
            <h3>Monthly Budget</h3>
            <div style={{display:"flex", gap:8}}>
              <input type="number" value={budget} onChange={e=>setNewBudget(e.target.value)} placeholder="Enter monthly budget" />
              <div style={{alignSelf:"center"}}>₹</div>
            </div>
            {message && <div style={{marginTop:8, color:"#ffd166"}}>{message}</div>}
          </div>

          <ExpenseForm onAdd={handleAdd} />
          <ExpenseList expenses={expenses} onDelete={handleDelete} />
        </section>

        <aside className="right">
          <ExpensePieChart expenses={expenses} />
          <ReportChart expenses={expenses} />
          <FeedbackForm />
        </aside>
      </main>
    </div>
  );
}

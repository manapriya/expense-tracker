// src/components/ExpenseList.jsx
import React from "react";

export default function ExpenseList({ expenses=[], onDelete }) {
  return (
    <div className="card">
      <h3>Expense List</h3>
      {expenses.length === 0 && <div style={{color:"#94a3b8"}}>No expenses added yet.</div>}
      {expenses.map(exp => (
        <div key={exp._id} className="expense-item" style={{display:"flex", justifyContent:"space-between", alignItems:"center", padding:"8px 0"}}>
          <div>
            <div style={{fontWeight:600}}>{exp.title}</div>
            <div style={{fontSize:12, color:"#94a3b8"}}>{new Date(exp.date).toLocaleDateString()} · {exp.category}</div>
            {exp.description && <div style={{fontSize:12, color:"#94a3b8"}}>{exp.description}</div>}
          </div>
          <div style={{textAlign:"right"}}>
            <div style={{fontWeight:700}}>₹ {Number(exp.amount).toFixed(2)}</div>
            <div style={{marginTop:6}}>
              <button className="btn ghost" onClick={()=>onDelete(exp._id)}>Delete</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

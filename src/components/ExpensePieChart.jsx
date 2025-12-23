// src/components/ExpensePieChart.jsx
import React, { useMemo } from "react";

function Pie({ data }) {
  const total = data.reduce((s,d)=>s+d.value,0) || 1;
  let angle = 0;
  return (
    <svg viewBox="0 0 120 120" width="100%" height="200">
      {data.map((d,i)=>{
        const slice = (d.value/total)*Math.PI*2;
        const x1 = Math.cos(angle)*50 + 60;
        const y1 = Math.sin(angle)*50 + 60;
        angle += slice;
        const x2 = Math.cos(angle)*50 + 60;
        const y2 = Math.sin(angle)*50 + 60;
        const large = slice > Math.PI ? 1 : 0;
        const path = `M60,60 L ${x1},${y1} A 50 50 0 ${large} 1 ${x2},${y2} Z`;
        return <path key={i} d={path} fill={`hsl(${(i*60)%360} 70% 55%)`} stroke="#071127" strokeWidth="0.5" />;
      })}
    </svg>
  );
}

export default function ExpensePieChart({ expenses=[] }) {
  const byCategory = useMemo(()=>{
    const m={};
    expenses.forEach(e=> m[e.category] = (m[e.category]||0)+Number(e.amount||0));
    return Object.entries(m).map(([label,value])=>({label,value}));
  },[expenses]);

  return (
    <div className="card">
      <h3>Spending by Category</h3>
      {byCategory.length===0 ? <div style={{color:"#94a3b8"}}>No expenses to show in pie chart.</div> : (
        <>
          <Pie data={byCategory} />
          <div style={{marginTop:8}}>
            {byCategory.map(b=> <div key={b.label} style={{display:"flex", justifyContent:"space-between"}}><div>{b.label}</div><div>₹ {b.value.toFixed(2)}</div></div>)}
          </div>
        </>
      )}
    </div>
  );
}

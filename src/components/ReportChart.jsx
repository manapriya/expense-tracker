// src/components/ReportChart.jsx
import React, { useMemo } from "react";

export default function ReportChart({ expenses = [] }) {
  // Process monthly totals for last 6 months
  const months = useMemo(() => {
    const map = {};

    expenses.forEach((e) => {
      const d = new Date(e.date);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      map[key] = (map[key] || 0) + Number(e.amount || 0);
    });

    // Convert to array
    const arr = Object.entries(map).map(([month, total]) => ({
      month,
      total,
    }));

    // Sort oldest → newest
    arr.sort((a, b) => a.month.localeCompare(b.month));

    // Last 6 months
    return arr.slice(-6);
  }, [expenses]);

  if (months.length === 0) {
    return (
      <div className="card">
        <h3>Monthly Summary</h3>
        <p style={{ color: "#94a3b8" }}>No monthly data yet.</p>
      </div>
    );
  }

  // Find max spending for scaling bar height
  const max = Math.max(...months.map((m) => m.total), 1);

  return (
    <div className="card">
      <h3>Monthly Expense Graph</h3>

      <svg width="100%" height="200" viewBox="0 0 300 200">

        {/* Bars */}
        {months.map((m, i) => {
          const barHeight = (m.total / max) * 150; // max bar = 150px
          const x = 20 + i * 50;
          const y = 180 - barHeight;

          return (
            <g key={m.month}>
              <rect
                x={x}
                y={y}
                width="40"
                height={barHeight}
                fill="hsl(200,70%,60%)"
              />
              <text x={x + 20} y={195} fontSize="10" textAnchor="middle">
                {m.month.split("-")[1]}
              </text>
              <text
                x={x + 20}
                y={y - 5}
                fontSize="10"
                textAnchor="middle"
                fill="#ffd166"
              >
                ₹{m.total.toFixed(0)}
              </text>
            </g>
          );
        })}

        {/* Axis line */}
        <line x1="10" y1="180" x2="290" y2="180" stroke="#fff" strokeWidth="1" />
      </svg>

    </div>
  );
}

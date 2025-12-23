// backend/server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import Expense from "./models/Expense.js";
import Feedback from "./models/Feedback.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// connect DB
connectDB();

// --- AUTH (single fixed user) ---
const FIXED_USER = { email: "test@gmail.com", password: "1234", name: "Test User" };

app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;
  if (email === FIXED_USER.email && password === FIXED_USER.password) {
    return res.json({ success: true, user: { name: FIXED_USER.name, email: FIXED_USER.email } });
  }
  return res.status(401).json({ success: false, message: "Invalid credentials" });
});

// --- EXPENSES ---
// Get all expenses
app.get("/api/expenses", async (req, res) => {
  try {
    const expenses = await Expense.find().sort({ date: -1 });
    res.json(expenses);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Create expense
app.post("/api/expenses", async (req, res) => {
  try {
    const { title, amount, category, date, description } = req.body;
    if (!title || !amount || !category || !date) return res.status(400).json({ message: "Missing fields" });
    const exp = new Expense({ title, amount, category, date: new Date(date), description });
    await exp.save();
    res.status(201).json(exp);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Delete expense
app.delete("/api/expenses/:id", async (req, res) => {
  try {
    await Expense.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Summary: by category and monthly totals
app.get("/api/expenses/summary", async (req, res) => {
  try {
    const byCategory = await Expense.aggregate([
      { $group: { _id: "$category", total: { $sum: "$amount" } } },
      { $project: { category: "$_id", total: 1, _id: 0 } },
    ]);
    const monthly = await Expense.aggregate([
      {
        $group: {
          _id: { year: { $year: "$date" }, month: { $month: "$date" } },
          total: { $sum: "$amount" },
        },
      },
      { $sort: { "_id.year": -1, "_id.month": -1 } },
    ]);
    res.json({ byCategory, monthly });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// --- FEEDBACK ---
app.post("/api/feedback", async (req, res) => {
  try {
    const { name, email, message, rating } = req.body;
    if (!message) return res.status(400).json({ message: "Message required" });
    const fb = new Feedback({ name, email, message, rating: Number(rating || 0) });
    await fb.save();
    res.status(201).json(fb);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// list feedback (optional)
app.get("/api/feedback", async (req, res) => {
  try {
    const all = await Feedback.find().sort({ createdAt: -1 });
    res.json(all);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// start
const PORT = process.env.PORT || 5003;
app.listen(PORT, () => console.log(`🚀 Server running on ${PORT}`));

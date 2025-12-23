// backend/models/Expense.js
import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  amount: { type: Number, required: true },
  category: { type: String, required: true, trim: true },
  date: { type: Date, required: true },
  description: { type: String, default: "" },
}, { timestamps: true });

const Expense = mongoose.model("Expense", expenseSchema);
export default Expense;

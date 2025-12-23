import express from "express";
import {
  createExpense,
  getExpenses,
  getExpenseById,
  updateExpense,
  deleteExpense,
  getSummary,
} from "../controllers/expenseController.js";

const router = express.Router();

router.get("/", getExpenses);
router.post("/", createExpense);
router.get("/summary", getSummary);
router.get("/:id", getExpenseById);
router.put("/:id", updateExpense);
router.delete("/:id", deleteExpense);

export default router;

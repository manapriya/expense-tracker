// backend/routes/expenseRoutes.js
import express from "express";
import auth from "../middleware/auth.js";
import {
  createExpense,
  getExpenses,
  getExpenseById,
  updateExpense,
  deleteExpense,
  getSummary,
} from "../controllers/expenseController.js";

const router = express.Router();
router.use(auth); // protect all expense routes
router.get("/", getExpenses);
router.post("/", createExpense);
router.get("/summary", getSummary);
router.get("/:id", getExpenseById);
router.put("/:id", updateExpense);
router.delete("/:id", deleteExpense);

export default router;

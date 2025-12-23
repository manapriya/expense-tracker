// backend/routes/feedbackRoutes.js
import express from "express";
import auth from "../middleware/auth.js";
import { submitFeedback, listFeedback } from "../controllers/feedbackController.js";

const router = express.Router();
router.post("/", auth, submitFeedback); // require login to submit (optional)
router.get("/", auth, listFeedback); // admin-only? currently any logged in user
export default router;

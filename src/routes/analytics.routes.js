import express from "express";
import { protect } from "../middlewares/auth.js";
import {
  ramadanProgress,
  completionHistory,
  worshipTotals,
  streakInsights
} from "../controllers/analytics.controller.js";

const router = express.Router();

router.get("/progress", protect, ramadanProgress);
router.get("/history", protect, completionHistory);
router.get("/totals", protect, worshipTotals);
router.get("/streaks", protect, streakInsights);

export default router;

import { Router } from "express";
import { protect } from "../middlewares/auth.js";
import { ramadanContext } from "../middlewares/ramadan.middleware.js";
import {
  getTodayWorship,
  updateWorship
} from "../controllers/dailyworship.controllers.js";

const router = Router();

router.get("/today", protect, ramadanContext, getTodayWorship);
router.patch("/update", protect, ramadanContext, updateWorship);

export default router;

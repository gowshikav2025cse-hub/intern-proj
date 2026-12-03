
import express from "express";
import {
  getMyProgress,
  getAllProgress,
  completeLesson
} from "../controllers/progressController.js";
import protect from "../middleware/authMiddleware.js";
import adminOnly from "../middleware/adminMiddleware.js";

const router = express.Router();

router.use(protect);

router.get("/my", getMyProgress);
router.get("/", adminOnly, getAllProgress);
router.post("/complete-lesson", completeLesson);

export default router;

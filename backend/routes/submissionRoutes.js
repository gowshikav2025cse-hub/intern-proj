
import express from "express";
import {
  submitAssessment,
  getMySubmissions,
  getAllSubmissions
} from "../controllers/submissionController.js";
import protect from "../middleware/authMiddleware.js";
import adminOnly from "../middleware/adminMiddleware.js";

const router = express.Router();

router.use(protect);

router.post("/", submitAssessment);
router.get("/my", getMySubmissions);
router.get("/", adminOnly, getAllSubmissions);

export default router;

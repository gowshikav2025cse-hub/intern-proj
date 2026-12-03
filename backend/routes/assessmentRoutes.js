
import express from "express";
import {
  getAssessments,
  getAssessment,
  createAssessment,
  updateAssessment,
  deleteAssessment
} from "../controllers/assessmentController.js";
import protect from "../middleware/authMiddleware.js";
import adminOnly from "../middleware/adminMiddleware.js";

const router = express.Router();

router.get("/", protect, getAssessments);
router.get("/:id", protect, getAssessment);

router.post("/", protect, adminOnly, createAssessment);
router.put("/:id", protect, adminOnly, updateAssessment);
router.delete("/:id", protect, adminOnly, deleteAssessment);

export default router;

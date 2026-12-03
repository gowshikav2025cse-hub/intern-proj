
import express from "express";
import {
  getMyCertificates,
  getAllCertificates,
  createCertificate
} from "../controllers/certificateController.js";
import protect from "../middleware/authMiddleware.js";
import adminOnly from "../middleware/adminMiddleware.js";

const router = express.Router();

router.use(protect);

router.get("/my", getMyCertificates);
router.get("/", adminOnly, getAllCertificates);
router.post("/", adminOnly, createCertificate);

export default router;

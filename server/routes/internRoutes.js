import express from "express";
import {
  createIntern,
  getInterns,
  deleteIntern,
} from "../controllers/internController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createIntern);
router.get("/", protect, getInterns);
router.delete("/:id", protect, deleteIntern);

export default router;
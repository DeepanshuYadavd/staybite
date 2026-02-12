import express from "express";
import { createPG, getAllPGs, getPGById, deletePG } from "../controllers/pg.controller.js";

import { protect, admin } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/", protect, admin, createPG);
router.get("/", getAllPGs);
router.get("/:id", getPGById);
router.delete("/:id", protect, admin, deletePG);

export default router;

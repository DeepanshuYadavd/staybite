import express from "express";
import { createFood, getAllFood, getFoodById, deleteFood } from "../controllers/food.controller.js";

import { protect, admin } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/", protect, admin, createFood);
router.get("/", getAllFood);
router.get("/:id", getFoodById);
router.delete("/:id", protect, admin, deleteFood);

export default router;

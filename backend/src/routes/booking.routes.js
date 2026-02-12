import express from "express";
import { createBooking, getMyBookings, getAllBookings, updateBookingStatus } from "../controllers/booking.controller.js";
import { protect, admin } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/", protect, createBooking);
router.get("/my-bookings", protect, getMyBookings);
router.get("/", protect, admin, getAllBookings);
router.put("/:id", protect, admin, updateBookingStatus);

export default router;

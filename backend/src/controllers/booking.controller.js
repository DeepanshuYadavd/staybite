import Booking from "../models/booking.model.js";

// Create a new booking
export const createBooking = async (req, res) => {
    try {
        const { pg, room, food, bookingType, amount } = req.body;

        // Constraint: User can only book one PG
        if (bookingType === "PG") {
            const existingPGBooking = await Booking.findOne({
                user: req.user._id,
                bookingType: "PG",
                status: { $ne: "CANCELLED" },
            });

        }

        const booking = await Booking.create({
            user: req.user._id,
            pg,
            room,
            food,
            bookingType,
            amount,
            status: "PENDING",
        });

        res.status(201).json(booking);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get logged-in user's bookings
export const getMyBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ user: req.user._id })
            .populate("pg", "name city image")
            .populate("room", "name image price")
            .populate("food", "name image price type")
            .sort({ createdAt: -1 });

        res.status(200).json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get all bookings (Admin)
export const getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find()
            .populate("user", "fullName email")
            .populate("pg", "name")
            .populate("room", "name")
            .populate("food", "name")
            .sort({ createdAt: -1 });
        res.status(200).json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update booking status (Admin)
export const updateBookingStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({ message: "Booking not found" });
        }

        booking.status = status;
        await booking.save();

        res.status(200).json(booking);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

import mongoose from "mongoose";

const roomSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        price: {
            type: String, // "₹6,000 / month"
            required: true,
        },
        image: {
            type: String,
            required: true,
        },
        features: {
            type: [String],
        },
        type: {
            type: String, // Single, Double, Triple Sharing etc.
        },
    },
    { timestamps: true }
);

const Room = mongoose.model("Room", roomSchema);

export default Room;

import mongoose from "mongoose";

const pgSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        city: {
            type: String,
            required: true,
        },
        rent: {
            type: String, // Kept as string to include currency symbol like "₹6,000"
            required: true,
        },
        price: { // Numeric price for sorting/filtering if needed later
            type: Number
        },
        type: {
            type: String,
            required: true, // Boys, Girls, Co-Living
        },
        image: {
            type: String,
            required: true,
        },
        description: {
            type: String,
        },
        features: {
            type: [String],
        },
        reviews: {
            type: [String],
        },
    },
    { timestamps: true }
);

const PG = mongoose.model("PG", pgSchema);

export default PG;

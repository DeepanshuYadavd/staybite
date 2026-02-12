import mongoose from "mongoose";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import PG from "./models/pg.model.js";
import Room from "./models/room.model.js";
import Food from "./models/food.model.js";

dotenv.config();

const pgData = [
    {
        name: "Green Villa PG",
        city: "Pune",
        rent: "₹6,000",
        price: 6000,
        type: "Boys",
        image: "pg1",
    },
    {
        name: "Skyline PG",
        city: "Bangalore",
        rent: "₹8,500",
        price: 8500,
        type: "Girls",
        image: "pg2",
    },
    {
        name: "Metro Homes PG",
        city: "Delhi",
        rent: "₹7,200",
        price: 7200,
        type: "Co-Living",
        image: "pg3",
    },
    {
        name: "Comfort Nest PG",
        city: "Hyderabad",
        rent: "₹6,800",
        price: 6800,
        type: "Boys",
        image: "pg4",
    },
];

const roomData = [
    {
        name: "Single Sharing Room",
        price: "₹6,000 / month",
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
        features: ["Single Bed", "Free Wi-Fi", "Study Table"],
    },
    {
        name: "Double Sharing Room",
        price: "₹5,000 / month",
        image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
        features: ["2 Beds", "Attached Bathroom", "Wi-Fi"],
    },
    {
        name: "Triple Sharing Room",
        price: "₹4,000 / month",
        image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688",
        features: ["3 Beds", "Cupboard", "24/7 Water"],
    },
    {
        name: "AC Deluxe Room",
        price: "₹9,000 / month",
        image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2",
        features: ["AC", "Attached Bathroom", "Food Included"],
    },
];

const foodData = [
    {
        name: "Veg Thali",
        price: 150,
        image: "https://images.unsplash.com/photo-1546833999-b9f581602922",
        description: "Complete meal with Roti, Sabzi, Rice, Dal",
        category: "Lunch",
        type: "Veg",
    },
    {
        name: "Chicken Biryani",
        price: 250,
        image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8",
        description: "Aromatic basmati rice with tender chicken chunks",
        category: "Dinner",
        type: "Non-Veg",
    },
    {
        name: "Paneer Butter Masala",
        price: 200,
        image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7",
        description: "Rich creamy paneer gravy",
        category: "Dinner",
        type: "Veg",
    },
    {
        name: "Aloo Paratha",
        price: 80,
        image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec",
        description: "Stuffed potato paratha with curd",
        category: "Breakfast",
        type: "Veg",
    },
    {
        name: "Masala Dosa",
        price: 100,
        image: "https://images.unsplash.com/photo-1668236368031-48e3e46c7693",
        description: "Stuffed potato dosa with chutney",
        category: "Breakfast",
        type: "Veg",
    },
];

const seedData = async () => {
    try {
        await connectDB();

        await PG.deleteMany(); // Clear existing data
        await Room.deleteMany(); // Clear existing data
        await Food.deleteMany(); // Clear existing data

        await PG.insertMany(pgData);
        await Room.insertMany(roomData);
        await Food.insertMany(foodData);

        console.log("Data Seeded Successfully");
        process.exit();
    } catch (error) {
        console.error("Error seeding data:", error);
        process.exit(1);
    }
};

seedData();

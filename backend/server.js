const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/food-view");
        console.log("MongoDB connected ✅");
    } catch (err) {
        console.log("MongoDB connection error:", err);
    }
};

module.exports = connectDB;

const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("================================");
        console.log("MongoDB Connected Successfully!");
        console.log("Database Name:", mongoose.connection.name);
        console.log("Host:", mongoose.connection.host);
        console.log("================================");

        // Check user collection
        const User = require("../models/User");

        const userCount = await User.countDocuments();

        console.log("Total Registered Users:", userCount);

        const users = await User.find({})
            .select("name email role")
            .limit(10);

        console.log("Registered User Records:");

        users.forEach((user, index) => {
            console.log(`${index + 1}. ${user.email} (${user.role})`);
        });

    } catch (error) {
        console.error("MongoDB Connection Failed:", error.message);
        process.exit(1);
    }
};

module.exports = connectDB;

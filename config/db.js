const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/blogDB");
        console.log("MongoDB Connected");
    } catch (err) {
        console.log("DB Connection Error");
        console.log(err);
        process.exit(1);
    }
};

module.exports = connectDB;
const mongoose = require("mongoose");
const seed = require("./seed");
require("dotenv").config();

async function connectDB() {
  try {
    const uri = process.env.MONGODB_URI;

    if (!uri) {
      throw new Error("MONGODB_URI is missing from environment variables");
    }

    await mongoose.connect(uri, {
      dbName: "movie_hub",
    });

    console.log("✅ Mongoose connected to MongoDB Atlas!");

    await seed();

  } catch (err) {
    console.error("❌ Mongoose connection error:", err);
    throw err;
  }
}

module.exports = connectDB;

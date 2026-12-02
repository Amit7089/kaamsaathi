
require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Admin = require("../models/Admin");

const createAdmin = async () => {
  try {
    if (
      !process.env.ADMIN_NAME ||
      !process.env.ADMIN_EMAIL ||
      !process.env.ADMIN_PASSWORD
    ) {
      throw new Error("Admin environment variables are missing in .env");
    }

    await connectDB();

    const email = process.env.ADMIN_EMAIL.trim().toLowerCase();

    const existingAdmin = await Admin.findOne({ email });

    if (existingAdmin) {
      console.log("Admin account already exists!");
      return;
    }

    const admin = await Admin.create({
      name: process.env.ADMIN_NAME,
      email,
      password: process.env.ADMIN_PASSWORD,
    });

    console.log("Admin account created successfully!");
    console.log("Admin Email:", admin.email);
  } catch (error) {
    console.error("Admin Creation Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

createAdmin();

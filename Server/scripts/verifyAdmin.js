const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const User = require("../models/User");

async function verifyAdmin() {
  try {
    await mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/club-management");
    console.log("Connected to MongoDB");

    // Find the admin user
    const admin = await User.findOne({ email: "admin@gmail.com" });
    
    if (!admin) {
      console.log("❌ Admin user not found!");
      return;
    }

    console.log("✅ Admin user found:");
    console.log("📧 Email:", admin.email);
    console.log("👤 Username:", admin.username);
    console.log("🔑 Role:", admin.role);
    console.log("🆔 ID:", admin._id);

    // Test password
    const passwordTest = await bcrypt.compare("admin", admin.password);
    console.log("🔐 Password verification:", passwordTest ? "✅ VALID" : "❌ INVALID");

    // List all admin users
    const allAdmins = await User.find({ role: "admin" });
    console.log(`\n👥 Total admin users: ${allAdmins.length}`);
    allAdmins.forEach((user, index) => {
      console.log(`${index + 1}. ${user.email} (${user.username})`);
    });

  } catch (error) {
    console.error("❌ Error verifying admin:", error);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

verifyAdmin();

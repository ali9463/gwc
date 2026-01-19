const { Users } = require("./models/users");
const mongoose = require("mongoose");
require("dotenv").config();

const createAdmin = async () => {
  try {
    console.log("🔗 Connecting to MongoDB...");
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    // Check if admin already exists
    const existingAdmin = await Users.findOne({ email: "admin@gwc.com" });
    if (existingAdmin) {
      console.log("⚠️  Admin already exists with email: admin@gwc.com");
      process.exit(0);
    }

    // Create new admin
    const admin = await Users.create({
      email: "admin@gwc.com",
      password: "admin@gwc123",
      isAdmin: true,
      emailVerified: true,
      phoneVerified: false,
      refCode: "ADMIN001",
      firstDeposit: false,
      kycVerified: true,
      status: "active",
    });

    console.log("✅ Admin account created successfully!");
    console.log("📧 Email: admin@gwc.com");
    console.log("🔐 Password: admin@gwc123");
    console.log("\n👉 Login at: http://localhost:3000/admin-login");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error creating admin:", error.message);
    process.exit(1);
  }
};

createAdmin();


//node create-admin.js

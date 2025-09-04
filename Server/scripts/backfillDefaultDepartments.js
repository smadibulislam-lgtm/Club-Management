// scripts/backfillDefaultDepartments.js (run with: node scripts/backfillDefaultDepartments.js)
const mongoose = require("mongoose");
require("dotenv").config();
const Club = require("../models/club");
const Department = require("../models/departments");

const DEFAULT_DEPARTMENTS = [
  "Logistics",
  "Research and Development",
  "Creative",
  "Accounts",
  "HR",
];

(async () => {
  try {
    console.log("🔄 Connecting to MongoDB...");
    await mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/clubdb");
    console.log("✅ Connected to MongoDB");
    
    const clubs = await Club.find();
    console.log(`📋 Found ${clubs.length} clubs to process`);
    
    for (const club of clubs) {
      const existing = await Department.find({ clubId: club._id }).select("name");
      const existingNames = new Set(existing.map(d => d.name));
      const toCreate = DEFAULT_DEPARTMENTS
        .filter(n => !existingNames.has(n))
        .map(name => ({ clubId: club._id, name }));
        
      if (toCreate.length) {
        await Department.insertMany(toCreate, { ordered: false });
        console.log(`✅ Seeded ${toCreate.length} departments for club "${club.name}"`);
        console.log(`   Added: ${toCreate.map(d => d.name).join(", ")}`);
      } else {
        console.log(`✓ Club "${club.name}" already has all default departments`);
      }
    }
    
    console.log("🎉 Backfill completed successfully!");
    process.exit(0);
  } catch (e) {
    console.error("❌ Error during backfill:", e.message);
    console.error(e);
    process.exit(1);
  }
})();

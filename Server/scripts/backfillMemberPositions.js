// scripts/backfillMemberPositions.js
const mongoose = require("mongoose");
require("dotenv").config();
const Member = require("../models/Member");

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    
    // Update all members without a position to "general member"
    const result = await Member.updateMany(
      { 
        $or: [
          { position: { $exists: false } },
          { position: null },
          { position: "" }
        ]
      },
      { $set: { position: "general member" } }
    );
    
    console.log(`Updated ${result.modifiedCount} members to have "general member" position`);
    
    // Show updated members
    const updatedMembers = await Member.find({ position: "general member" }).select("name email position");
    console.log("\nMembers with general member position:");
    updatedMembers.forEach(member => {
      console.log(`- ${member.name} (${member.email}) - Position: ${member.position}`);
    });
    
    console.log("\nDone!");
    process.exit(0);
  } catch (e) {
    console.error("Error:", e);
    process.exit(1);
  }
})();

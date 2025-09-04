const mongoose = require("mongoose");
require("dotenv").config();
const Club = require("../models/club");
const Department = require("../models/departments");

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/clubdb");
    
    const departments = await Department.find().populate('clubId', 'name');
    console.log('\n📋 All departments in database:');
    
    const clubGroups = {};
    departments.forEach(dept => {
      const clubName = dept.clubId?.name || 'Unknown Club';
      if (!clubGroups[clubName]) clubGroups[clubName] = [];
      clubGroups[clubName].push(dept.name);
    });
    
    Object.keys(clubGroups).forEach(clubName => {
      console.log(`\n🏢 ${clubName}:`);
      clubGroups[clubName].forEach(deptName => {
        console.log(`   • ${deptName}`);
      });
    });
    
    console.log('\n✅ Done!');
    process.exit(0);
  } catch (e) {
    console.error("❌ Error:", e.message);
    process.exit(1);
  }
})();

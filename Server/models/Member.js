const mongoose = require("mongoose");

const memberSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  id: String,
  club: String,
  department: String,
});

module.exports = mongoose.model("Member", memberSchema);

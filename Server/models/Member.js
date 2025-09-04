const mongoose = require("mongoose");
const { POSITIONS } = require("../config/positions");

const memberSchema = new mongoose.Schema({
  name:       { type: String, required: true, trim: true, index: true },
  email:      { type: String, required: true, lowercase: true, trim: true, unique: true, index: true },
  phone:      { type: String, trim: true },
  studentId:  { type: String, trim: true, index: true },
  clubId:     { type: mongoose.Schema.Types.ObjectId, ref: "Club", required: true, index: true },
  departmentId:{ type: mongoose.Schema.Types.ObjectId, ref: "Department", index: true },
  position:   { type: String, required: true, enum: POSITIONS, trim: true }, // Position is required with enum validation
  committeeIds:[{ type: mongoose.Schema.Types.ObjectId, ref: "Committee", default: [] }],
  status:     { type: String, enum: ["active","pending","alumni"], default: "active" }
}, { timestamps: true });

module.exports = mongoose.model("Member", memberSchema);


const mongoose = require("mongoose");

const departmentSchema = new mongoose.Schema({
  clubId: { type: mongoose.Schema.Types.ObjectId, ref: "Club", required: true, index: true },
  name:   { type: String, required: true, trim: true }
}, { timestamps: true });

departmentSchema.index({ clubId: 1, name: 1 }, { unique: true });

module.exports = mongoose.model("Department", departmentSchema);

const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({
  eventId:   { type: mongoose.Schema.Types.ObjectId, ref: "Event", required: true, index: true },
  memberId:  { type: mongoose.Schema.Types.ObjectId, ref: "Member", required: true, index: true },
  present:   { type: Boolean, default: true },
  markedBy:  { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // optional
}, { timestamps: true });

attendanceSchema.index({ eventId: 1, memberId: 1 }, { unique: true });

module.exports = mongoose.model("Attendance", attendanceSchema);

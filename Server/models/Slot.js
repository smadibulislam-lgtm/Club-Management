const mongoose = require("mongoose");

const slotSchema = new mongoose.Schema({
  title:      { type: String, trim: true },                            // optional label
  clubId:     { type: mongoose.Schema.Types.ObjectId, ref: "Club", required: true, index: true },
  eventId:    { type: mongoose.Schema.Types.ObjectId, ref: "Event", index: true }, // optional link to an event
  venue:      { type: String, required: true, trim: true, index: true },          // e.g., Auditorium A
  startsAt:   { type: Date, required: true, index: true },
  endsAt:     { type: Date, required: true, index: true },
  capacity:   { type: Number, default: 0 },
  status:     { type: String, enum: ["pending","approved","rejected"], default: "pending", index: true },
  notes:      { type: String, trim: true },
  requestedBy:{ type: String, trim: true },                                       // display-only (e.g., user email)
  approvedBy: { type: String, trim: true },
}, { timestamps: true });

// prevent endsAt < startsAt
slotSchema.pre("save", function(next) {
  if (this.endsAt <= this.startsAt) return next(new Error("endsAt must be after startsAt"));
  next();
});

module.exports = mongoose.model("Slot", slotSchema);

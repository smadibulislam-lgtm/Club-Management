const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  title:       { type: String, required: true, trim: true },
  clubId:      { type: mongoose.Schema.Types.ObjectId, ref: "Club", required: true, index: true },
  startsAt:    { type: Date, required: true, index: true },
  endsAt:      { type: Date, required: true, index: true },
  location:    { type: String, trim: true },
  capacity:    { type: Number, default: 0 },
  sponsors:    [{ type: String, trim: true }],
  status:      { type: String, enum: ["upcoming","ongoing","past"], index: true },
  notes:       { type: String, trim: true },
}, { timestamps: true });

// keep status consistent at save-time
eventSchema.pre("save", function(next) {
  const now = new Date();
  if (this.startsAt <= now && this.endsAt >= now) this.status = "ongoing";
  else if (this.endsAt < now) this.status = "past";
  else this.status = "upcoming";
  next();
});

module.exports = mongoose.model("Event", eventSchema);

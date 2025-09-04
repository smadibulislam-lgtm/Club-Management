const mongoose = require("mongoose");

const onlyUpperLetters = /^[A-Z]{2,10}$/;         // A–Z only, 2–10 chars
const bdPhone = /^\+880\d{9,10}$/;                // +880 + 9-10 digits

const clubSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, unique: true },
  shortCode: {
    type: String,
    required: true,
    trim: true,
    unique: true,
    uppercase: true,
    match: onlyUpperLetters, // enforce A–Z only
    immutable: true,         // cannot change after create
  },
  clubNumericId: {
    type: Number,
    required: true,
    unique: true,
    min: 100,
    immutable: true,         // cannot change after create
  },
  description: { type: String, trim: true },
  establishedAt: { type: Date },
  advisorName: { type: String, trim: true },
  email: { type: String, trim: true, lowercase: true, unique: true, sparse: true },
  phone: { type: String, trim: true, unique: true, sparse: true, match: bdPhone },
  logoUrl: { type: String, trim: true },
  facebook: { type: String, trim: true },
  instagram: { type: String, trim: true },
  website: { type: String, trim: true },
  status: { type: String, enum: ["active","inactive"], default: "active" },
}, { timestamps: true });

clubSchema.index({ name: 1 });
clubSchema.index({ shortCode: 1 }, { unique: true });
clubSchema.index({ clubNumericId: 1 }, { unique: true });

module.exports = mongoose.model("Club", clubSchema);

const mongoose = require("mongoose");

const siteSettingsSchema = new mongoose.Schema({
  homeDescription: { type: String, default: "Welcome to the Club Management System." },
  weekSummary: { type: String, default: "" },
  updatedBy: { type: String, default: "" },
}, { timestamps: true });

module.exports = mongoose.model("SiteSettings", siteSettingsSchema);
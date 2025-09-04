const SiteSettings = require("../models/SiteSettings");

exports.getSettings = async (_req, res) => {
  let s = await SiteSettings.findOne({});
  if (!s) s = await SiteSettings.create({});
  res.json(s);
};

exports.updateSettings = async (req, res) => {
  const { homeDescription, weekSummary } = req.body;
  let s = await SiteSettings.findOne({});
  if (!s) s = await SiteSettings.create({});
  s.homeDescription = homeDescription ?? s.homeDescription;
  s.weekSummary = weekSummary ?? s.weekSummary;
  s.updatedBy = (req.user?.username || "anonymous");
  await s.save();
  res.json(s);
};
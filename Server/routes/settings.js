const express = require("express");
const { getSettings, updateSettings } = require("../controllers/settingsController");
const router = express.Router();

router.get("/", getSettings);
// leave open for now (you said "everyone can edit for now"), later add auth
router.put("/", updateSettings);

module.exports = router;
const express = require("express");
const { getStats, getClubStats } = require("../controllers/statsController");
const router = express.Router();

router.get("/", getStats);
router.get("/club/:clubId", getClubStats);

module.exports = router;

const express = require("express");
const router = express.Router();
const memberController = require("../controllers/memberController");

router.post("/add", memberController.addMember);
router.get("/all", memberController.getMembers);

module.exports = router;

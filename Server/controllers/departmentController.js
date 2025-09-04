const mongoose = require("mongoose");
const Department = require("../models/departments");

const createDepartment = async (req, res) => {
  try {
    const { clubId, name } = req.body;
    if (!mongoose.Types.ObjectId.isValid(clubId)) {
      return res.status(400).json({ message: "Invalid clubId" });
    }
    const department = await Department.create({ clubId, name });
    res.status(201).json(department);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const getDepartments = async (req, res) => {
  try {
    const { clubId } = req.query;
    const filter = {};
    if (clubId) {
      if (!mongoose.Types.ObjectId.isValid(clubId)) {
        return res.status(400).json({ message: "Invalid clubId" });
      }
      filter.clubId = clubId;
    }
    const departments = await Department.find(filter).sort("name");
    res.json(departments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { createDepartment, getDepartments };

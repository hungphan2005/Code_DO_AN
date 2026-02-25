const express = require("express");
const router = express.Router();
const User = require("../models/User");

// Tạo user
router.post("/", async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ message: "Error creating user" });
  }
});

// Lấy tất cả user
router.get("/", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

module.exports = router;
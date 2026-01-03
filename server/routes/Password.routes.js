const express = require("express");
const bcrypt = require("bcryptjs");
const Password = require("../models/Password");

const router = express.Router();

router.post("/save", async (req, res) => {
  const { password, strength } = req.body;

  if (!password) {
    return res.status(400).json({ message: "Password required" });
  }

  const hash = await bcrypt.hash(password, 12);

  await Password.create({
    hash,
    strength,
  });

  res.json({ message: "Saved securely" });
});

router.get("/history", async (req, res) => {
  const data = await Password.find()
    .sort({ createdAt: -1 })
    .limit(10)
    .select("-hash");

  res.json(data);
});

module.exports = router;

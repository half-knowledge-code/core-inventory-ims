const express = require("express");
const router = express.Router();
const Move = require("../models/move");

router.get("/moves", async (req, res) => {
  const moves = await Move.find().sort({ date: -1 });
  res.json(moves);
});

module.exports = router;
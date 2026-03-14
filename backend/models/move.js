const mongoose = require("mongoose");

const moveSchema = new mongoose.Schema({
  productName: String,
  type: String, // stockin or stockout
  quantity: Number,
  date: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Move", moveSchema);
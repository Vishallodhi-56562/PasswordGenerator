const mongoose = require("mongoose");

const passwordSchema = new mongoose.Schema({
  hash: {
    type: String,
    required: true,
  },
  strength: Number,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Password", passwordSchema);

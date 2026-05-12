const mongoose = require("mongoose");

const tokenBlacklistSchema = new mongoose.Schema({
  token: {
    type: String,
    required: [true, "Token is required to blacklist!"],
    unique: [true, "Token is already blacklisted!"],
  },
  blacklistedAt: {
    type: Date,
    default: Date.now,
    expires: 86400,
  },
});

const tokenBlacklistModel = mongoose.model(
  "tokenBlacklist",
  tokenBlacklistSchema,
);

module.exports = tokenBlacklistModel;

const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
  {
    author: {
      name: String,
      email: String,
      profileImage: String,
      title: String,
    },
    content: {
      type: String,
      required: true,
    },
    timestamp: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Post", postSchema);

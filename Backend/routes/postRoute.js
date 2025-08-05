const express = require("express");
const router = express.Router();
const { createPost, getPosts } = require("../controllers/postController");

router.post("/", createPost);     // Create a post
router.get("/", getPosts);        // Get all posts

module.exports = router;

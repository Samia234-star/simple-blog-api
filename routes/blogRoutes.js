// routes/blogRoutes.js

const express = require("express");
const router = express.Router();

const {
  createBlog,
  getAllBlogs,
  getSingleBlog,
} = require("../controllers/blogController");

// POST /api/blogs
router.post("/", createBlog);

// GET /api/blogs
router.get("/", getAllBlogs);

// GET /api/blogs/:id
router.get("/:id", getSingleBlog);

module.exports = router;
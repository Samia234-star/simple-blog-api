// controllers/blogController.js


let blogs = [];
let idCounter = 1;

// Create Blog
const createBlog = (req, res) => {
  const { title, description, author } = req.body;

  // Simple validation
  if (!title || !description || !author) {
    return res.status(400).json({
      success: false,
      message: "title, description, author সবগুলো দিতে হবে",
      data: {},
    });
  }

  const newBlog = {
    id: idCounter++,
    title,
    description,
    author,
  };

  blogs.push(newBlog);

  res.status(201).json({
    success: true,
    message: "Blog created successfully",
    data: newBlog,
  });
};

// Get All Blogs
const getAllBlogs = (req, res) => {
  res.status(200).json({
    success: true,
    message: "All blogs fetched successfully",
    data: blogs,
  });
};

// Get Single Blog
const getSingleBlog = (req, res) => {
  const { id } = req.params;
  const blog = blogs.find((b) => b.id === parseInt(id));

  if (!blog) {
    return res.status(404).json({
      success: false,
      message: "Blog not found",
      data: {},
    });
  }

  res.status(200).json({
    success: true,
    message: "Blog fetched successfully",
    data: blog,
  });
};

module.exports = {
  createBlog,
  getAllBlogs,
  getSingleBlog,
};
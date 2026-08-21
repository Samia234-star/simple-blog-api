// server.js

const express = require("express");
const logger = require("./middleware/logger");
const blogRoutes = require("./routes/blogRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

//  built-in middleware
app.use(express.json());

// custom logger middleware
app.use(logger);

// Root route 
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Simple Blog API is running",
    data: {},
  });
});

// Blog routes
app.use("/api/blogs", blogRoutes);

// 404 handler 
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
    data: {},
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
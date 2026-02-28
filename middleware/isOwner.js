const Blog = require("../models/Blog");

module.exports = async (req, res, next) => {

  const blog = await Blog.findById(req.params.id);

  // blog exist check
  if (!blog) {
    return res.send("Blog not found");
  }

  // author missing check (OLD DATA FIX)
  if (!blog.author) {
    return res.send("Owner not defined for this blog");
  }

  // ownership check
  if (!blog.author.equals(req.session.userId)) {
    return res.send("You are not authorized");
  }

  next();
};
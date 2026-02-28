const Blog = require("../models/Blog");
const mongoose = require("mongoose");

// Show all blogs
exports.index = async (req, res, next) => {
  try {
    // throw new Error("test crash");   // ⭐ TEST LINE for error page (error.ejs)
    const blogs = await Blog.find();
    res.render("blog/index", { blogs });
  } catch (err) {
    next(err);
  }
};

// Show single blog
exports.show = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      req.flash("error", "Invalid Blog ID");
      return res.redirect("/blogs");
    }

    const blog = await Blog.findById(req.params.id);
    res.render("blog/show", { blog });
  } catch (err) {
    next(err);
  }
};

// Show create form
exports.newForm = (req, res) => {
  res.render("blog/new");
};

// Create blog
exports.create = async (req, res, next) => {
  try {
    const { title, content } = req.body;

    // ⭐ VALIDATION (NEW ADD)
    if (!title?.trim() || !content?.trim()) {
      req.flash("error", "Title and Content required");
      return res.redirect("/blogs/new");
    }

    const blog = new Blog({
      title,
      content,
      author: req.session.userId
    });

    await blog.save();

    // req.flash("success", "Blog created");
    res.redirect("/blogs");
  } catch (err) {
    next(err);
  }
};

// Show edit form
exports.editForm = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      req.flash("error", "Invalid Blog ID");
      return res.redirect("/blogs");
    }

    const blog = await Blog.findById(req.params.id);
    res.render("blog/edit", { blog });
  } catch (err) {
    next(err);
  }
};

// Update blog
exports.update = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      req.flash("error", "Invalid Blog ID");
      return res.redirect("/blogs");
    }

    await Blog.findByIdAndUpdate(req.params.id, {
      title: req.body.title,
      content: req.body.content,
    });

    res.redirect(`/blogs/${req.params.id}`);
  } catch (err) {
    next(err);
  }
};

// Delete blog
exports.destroy = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      req.flash("error", "Invalid Blog ID");
      return res.redirect("/blogs");
    }

    await Blog.findByIdAndDelete(req.params.id);
    res.redirect("/blogs");
  } catch (err) {
    next(err);
  }
};
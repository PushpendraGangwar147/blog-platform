const express = require("express");
const router = express.Router();

const blogController = require("../controllers/blog");
const isLoggedIn = require("../middleware/middlewareTemp");
const isOwner = require("../middleware/isOwner");

// ================= READ =================

// Show all blogs
router.get("/blogs", blogController.index);

// Show create blog form (IMPORTANT: before :id)
router.get("/blogs/new", isLoggedIn, blogController.newForm);

// Show single blog (ALWAYS LAST)
router.get("/blogs/:id", blogController.show);

// ================= CREATE =================

// Create blog
router.post("/blogs", isLoggedIn, blogController.create);

// ================= UPDATE =================

router.get("/blogs/:id/edit", isLoggedIn, isOwner, blogController.editForm);

router.put("/blogs/:id", isLoggedIn, isOwner, blogController.update);

// ================= DELETE =================

router.delete("/blogs/:id", isLoggedIn, isOwner, blogController.destroy);

module.exports = router;
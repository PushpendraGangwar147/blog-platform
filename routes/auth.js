const express = require("express");
const router = express.Router();

// Authentication (auth) wale root se connect
const { registerUser, loginUser, logoutUser } = require("../controllers/auth");


// ---------- AUTH ACTION ROUTES ----------

// register user
router.post("/register", registerUser);

// login user
router.post("/login", loginUser);

// logout
router.get("/logout", logoutUser);


// ---------- FORM PAGES ----------

// Register page
router.get("/register", (req, res) => {
    res.render("auth/register");
});

// Login page
router.get("/login", (req, res) => {
    res.render("auth/login");
});


module.exports = router;
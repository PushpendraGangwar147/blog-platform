const User = require("../models/User");
const bcrypt = require("bcrypt");

// REGISTER USER
const registerUser = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // password hashing
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            username,
            email,
            password: hashedPassword
        });

        await newUser.save();

        // req.flash("success", "User Registered Successfully");
        res.redirect("/login");

    } catch (err) {
        console.log(err);
        req.flash("error", "Error in Registration");
        res.redirect("/register");
    }
};

// LOGIN USER
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // find user
        const user = await User.findOne({ email });

        if (!user) {
            req.flash("error", "Invalid Email or Password");
            return res.redirect("/login");
        }

        // compare password
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            req.flash("error", "Invalid Email or Password");
            return res.redirect("/login");
        }

        // session create
        req.session.userId = user._id;

        // req.flash("success", "Login Successful");
        res.redirect("/blogs");

    } catch (err) {
        console.log(err);
        req.flash("error", "Login Error");
        res.redirect("/login");
    }
};

// LOGOUT USER
const logoutUser = (req, res) => {

    // req.flash("success", "Logged Out Successfully"); // flash PEHLE

    req.session.destroy((err) => {

        if (err) {
            console.log(err);
            return res.redirect("/blogs");
        }

        res.redirect("/blogs");
    });

};





module.exports = {
    registerUser,
    loginUser,
    logoutUser
};
const express = require("express");
const app = express();
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");   // layout engine (boilerplate ke liye)

app.use(methodOverride("_method"));

const session = require("express-session");    // “User logged in hai” — server ko yaad rehta hai.
const flash = require("connect-flash");        // Error/success messages ke liye : “Invalid password”, “Login successful”

const PORT = 3000;

// View engine setup
app.set("view engine", "ejs");
app.engine("ejs", ejsMate);   // boilerplate layout enable

// CONNECT TO DATABASE 
const connectDB = require("./config/db");
connectDB();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.use(session({
    secret: "supersecretkey",
    resave: false,
    saveUninitialized: false
}));

app.use(flash());                              //  flash middleware SESSION ke baad

app.use((req,res,next)=>{
  res.locals.currentUser = req.session.userId;
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  next();
});

const authRoutes = require("./routes/auth");     // Authentication Part - login/logout/register
app.use("/", authRoutes);

const blogRoutes = require("./routes/blog");     // Blog Routes 
app.use("/", blogRoutes);

// Basic route (testing)
app.get("/test", (req, res) => {
    res.send("Blog Platform Started");
});

// GLOBAL ERROR HANDLER (NEW ADD)
app.use((err, req, res, next) => {
    console.log(err);
    res.status(500).render("error");
});

// Server start
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
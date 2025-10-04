const User = require("../models/User");
const bcrypt = require("bcryptjs");

exports.getLogin = (req, res) => {
  res.render("login", { error: null });
};

exports.postLogin = async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await User.findOne({ username });
    if (!user || !(await user.matchPassword(password))) {
      return res.render("login", { error: "Invalid credentials" });
    }
    req.session.userId = user._id;
    res.redirect("/tasks/dashboard");
  } catch (err) {
    res.render("login", { error: "Something went wrong" });
  }
};

exports.getSignup = (req, res) => {
  res.render("signup", { error: null });
};

exports.postSignup = async (req, res) => {
  const { username, password } = req.body;
  try {
    const existing = await User.findOne({ username });
    if (existing) {
      return res.render("signup", { error: "Username already taken" });
    }
    const newUser = new User({ username, password });
    await newUser.save();
    req.session.userId = newUser._id;
    res.redirect("/tasks/dashboard");
  } catch (err) {
  console.error("Signup error details:", err.message);
  console.error("Full error object:", err);
  res.render("signup", { error: err.message || "Error creating account" });
}


};

exports.logout = (req, res) => {
  req.session.destroy(() => {
    res.redirect("/login");
  });
};

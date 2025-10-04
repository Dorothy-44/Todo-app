const Task = require("../models/Task");

exports.dashboard = async (req, res) => {
  const filter = req.query.filter || "all";
  let query = { user: req.session.userId };

  if (filter === "pending") query.status = "pending";
  if (filter === "completed") query.status = "completed";

  const tasks = await Task.find(query).sort({ createdAt: -1 });
  res.render("dashboard", { tasks, filter });
};

exports.getNewTask = (req, res) => {
  res.render("newTask");
};

exports.postNewTask = async (req, res) => {
  const { title } = req.body;
  await Task.create({ title, user: req.session.userId });
  res.redirect("/tasks/dashboard");
};

exports.updateTask = async (req, res) => {
  const { id, action } = req.params;
  let status = "pending";
  if (action === "complete") status = "completed";
  if (action === "delete") status = "deleted";

  await Task.findOneAndUpdate({ _id: id, user: req.session.userId }, { status });
  res.redirect("/tasks/dashboard");
};

const express = require("express");
const router = express.Router();
const taskController = require("../controllers/taskController");
const { isAuthenticated } = require("../middleware/authMiddleware");

router.get("/dashboard", isAuthenticated, taskController.dashboard);
router.get("/new", isAuthenticated, taskController.getNewTask);
router.post("/new", isAuthenticated, taskController.postNewTask);
router.get("/:id/:action", isAuthenticated, taskController.updateTask);

router.post("/", isAuthenticated, taskController.postNewTask);

module.exports = router;

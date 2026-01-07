const express = require("express");
const router = express.Router();

// Temporary in-memory storage
let tasks = [];

// GET all tasks
router.get("/", (req, res) => {
  res.json(tasks);
});

// CREATE a task
router.post("/", (req, res) => {
  const newTask = {
    id: Date.now(),
    title: req.body.title,
    completed: false,
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

// DELETE a task
router.delete("/:id", (req, res) => {
  tasks = tasks.filter((task) => task.id != req.params.id);
  res.json({ message: "Task deleted successfully" });
});

module.exports = router;

// UPDATE / TOGGLE task
router.patch("/:id", (req, res) => {
  const task = tasks.find((t) => t.id == req.params.id);

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  task.completed = !task.completed;
  res.json(task);
});

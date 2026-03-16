import { Router } from "express";
import utils from './utils.js';

const { createTask, findAllTasks, updTask, delTask } = utils;
const router = Router();

router.get("/tasks", async (req, res) => {
  try {
    const tasks = await findAllTasks();
    res.status(201).json(tasks);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch tasks" });
  }
});


router.post("/tasks", async (req, res) => {
  try {
    const result = await createTask(req.body);
    const newTask = { _id: result.insertedId, ...req.body };
    res.status(201).json(newTask);
  } catch (err) {
    console.error("Error creating task:", err); // helpful logging
    res.status(500).json({ error: "Failed to create task" });
  }
});


router.put("/tasks/:id", async (req, res) => {
  try {
    const updatedTask = await updTask(req.params.id, req.body);
    if (!updatedTask) {
      return res.status(404).json({ error: "Task not found" });
    }
    res.status(201).json(updatedTask);
  } catch (err) {
    res.status(500).json({ error: "Failed to update task" });
  }
});


router.delete("/tasks/:id", async (req, res) => {
  try {
    const deleted = await delTask(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Task not found" });
    }
    res.status(201).json({ message: "Task deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete task" });
  }
});

export default router;

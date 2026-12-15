const taskService = require("../services/taskService");

async function createTask(req, res) {
  try {
    const { title, description } = req.body;

    if (!title || typeof title !== "string" || !title.trim()) {
      return res.status(400).json({
        error: "Title is required",
      });
    }

    const task = await taskService.createTask(
      title.trim(),
      description || null
    );

    return res.status(201).json(task);
  } catch (error) {
    console.error("Error creating task:", error);

    return res.status(500).json({
      error: "Internal server error",
    });
  }
}

async function getAllTasks(req, res) {
  try {
    const tasks = await taskService.getAllTasks();

    return res.status(200).json(tasks);
  } catch (error) {
    console.error("Error fetching tasks:", error);

    return res.status(500).json({
      error: "Internal server error",
    });
  }
}

async function updateTask(req, res) {
  try {
    const { id } = req.params;
    const { completed } = req.body;

    if (!/^\d+$/.test(id) || Number(id) <= 0) {
      return res.status(400).json({
        error: "Invalid task ID",
      });
    }

    if (typeof completed !== "boolean") {
      return res.status(400).json({
        error: "Completed must be a boolean",
      });
    }

    const task = await taskService.updateTask(
      Number(id),
      completed
    );

    if (!task) {
      return res.status(404).json({
        error: "Task not found",
      });
    }

    return res.status(200).json(task);
  } catch (error) {
    console.error("Error updating task:", error);

    return res.status(500).json({
      error: "Internal server error",
    });
  }
}

async function deleteTask(req, res) {
  try {
    const { id } = req.params;

    if (!/^\d+$/.test(id) || Number(id) <= 0) {
      return res.status(400).json({
        error: "Invalid task ID",
      });
    }

    const task = await taskService.deleteTask(Number(id));

    if (!task) {
      return res.status(404).json({
        error: "Task not found",
      });
    }

    return res.status(200).json({
      message: "Task deleted successfully",
      task,
    });
  } catch (error) {
    console.error("Error deleting task:", error);

    return res.status(500).json({
      error: "Internal server error",
    });
  }
}

module.exports = {
  createTask,
  getAllTasks,
  updateTask,
  deleteTask,
}
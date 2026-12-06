const express = require("express");
const {
  createTask,
  getTask,
  deleteTask,
  getAllTaskStats,
  lastFiveTasks,
  getTasksByStatus,
  getTasksByPriority,
  updateTaskStatus,
} = require("../controllers/taskController");
const { auth, authAdmin, authUser } = require("../middlewares/auth");
const router = express.Router();

router.post("/createTask", auth, authAdmin, createTask);
router.get("/getAllTasks", auth, getTask);
router.delete("/deleteTask/:id", auth, authAdmin, deleteTask);
router.get("/getAllTaskStats", auth, getAllTaskStats);
router.get("/getRecentTasks", auth, lastFiveTasks);
router.get("/status/:status", auth, getTasksByStatus);
router.get("/priority/:priority", auth, getTasksByPriority);
router.patch("/updateTaskStatus/:id", auth, authUser, updateTaskStatus);
module.exports = router;

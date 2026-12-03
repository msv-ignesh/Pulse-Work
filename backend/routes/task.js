const express = require("express");
const {
  createTask,
  getTask,
  deleteTask,
  getAllTaskStats,
    lastFiveTasks,
} = require("../controllers/taskController");
const { auth, authAdmin } = require("../middlewares/auth");
const router = express.Router();

router.post("/createTask", auth, authAdmin, createTask);
router.get("/getAllTasks", auth, getTask);
router.delete("/deleteTask", auth, authAdmin, deleteTask);
router.get("/getAllTaskStats", auth, getAllTaskStats);
router.get("/getRecentTasks", auth, lastFiveTasks);
router.get("/status/:status", auth);
module.exports = router;

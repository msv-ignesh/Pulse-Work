const express = require("express");
const app = express();
const mongoose = require("mongoose");
const data = require("./db/db");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const authRoutes = require("./routes/auth");
const taskRoutes = require("./routes/task");
const userRoutes = require("./routes/user");
const Task = require("./models/task");
require("dotenv").config();
data.connect();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(
  cors({
    origin: "*",
  }),
);
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/task", taskRoutes);
app.use("/api/v1/user", userRoutes);
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "The data is running properly",
  });
});

app.get("/taskDetails", async (req, res) => {
  try {
    const details = await Task.find({});
    return res.status(200).json({
      success: true,
      data: details,
    });
  } catch (e) {
    return res.status(404).json({
      success: false,
      message: "Error",
    });
  }
});

app.delete("/deleteTask/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const deletedTask = await Task.findByIdAndDelete(id);

    if (!deletedTask) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Task deleted successfully",
      data: deletedTask,
    });
  } catch (e) {
    console.error("Failed to delete task:", e);
    return res.status(500).json({
      success: false,
      message: "Error deleting task",
    });
  }
});

app.listen(process.env.PORT, async () => {
  console.log("APP is running");
});

const User = require("../models/user");
const Task = require("../models/task");
exports.createTask = async (req, res) => {
  try {
    const { title, description, priority, assignedTo } = req.body;
    if (!title || !description || !priority || !assignedTo) {
      return res.status(400).json({
        success: false,
        message: "Please provide all the required fields",
      });
    }
    const checkUser = await User.findById(assignedTo);
    if (!checkUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    if (checkUser.status === false) {
      return res.status(400).json({
        success: false,
        message: "User is inactive",
      });
    }
    const createTask = await Task.create({
      title: title,
      description: description,
      priority: priority,
      assignedTo: checkUser._id,
      assignedBy: req.user._id
    });
    await createTask.populate([
      { path: "assignedTo", select: "name email" },
      { path: "assignedBy", select: "name email" },
    ]);
    return res.status(200).json({
      success: true,
      message: "Task created successfully",
      data: createTask,
    });
  } catch (err) {
    return res.status(404).json({
      success: false,
      message: err.message,
    });
  }
};
exports.getTask = async (req, res) => {
  try {
    let checkUser = req.user.role;
    console.log("Check entry");
    let getAllTasks;
    if (checkUser === "admin") {
      getAllTasks = await Task.find()
        .populate("assignedTo", "name email")
        .populate("assignedBy", "name email");
    } else {
      getAllTasks = await Task.find({ assignedTo: req.user._id })
        .populate("assignedTo", "name email")
        .populate("assignedBy", "name email");
    }
    return res.status(200).json({
      success: true,
      data: getAllTasks,
      message: "Tasks fetched successfully",
    });
  } catch (err) {
    return res.status(404).json({
      success: false,
      message: err.message,
    });
  }
};
exports.deleteTask = async (req, res) => {
  try {
    console.log("Check function");
    const { id } = req.body;
    
    const deleteTask = await Task.findOneAndDelete({_id: id, assignedBy: req.user._id});
    if (!deleteTask) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Task deleted successfully",
    });
  } catch (err) {
    return res.status(404).json({
      success: false,
      message: err.message,
    });
  }
};

exports.getAllTaskStats = async (req, res) => {
  try {
    const totalTasks = await Task.countDocuments();
    const totalPendingTasks = await Task.countDocuments({ status: "pending" });
    const totalInProgressTasks = await Task.countDocuments({
      status: "in-progress",
    });
    const totalCompletedTasks = await Task.countDocuments({
      status: "completed",
    });
    return res.status(200).json({
      success: true,
      data: {
        totalTasks,
        totalPendingTasks,
        totalInProgressTasks,
        totalCompletedTasks,
      },
      message: "Task stats fetched successfully",
    });
  } catch (err) {
    return res.status(404).json({
      success: false,
      message: err.message,
    });
  }
};

exports.lastFiveTasks = async (req, res) => {
  try {
    const recentTasks = await Task.find({ assignedBy: req.user._id })
      .sort({ createdAt: -1 })
      .limit(5);

    if (recentTasks.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No recent tasks found",
      });
    }
    return res.status(200).json({
      success: true,
      data: recentTasks,
      message: "Recent tasks fetched successfully",
    });
  } catch (err) {
    return res.status(404).json({
      success: false,
      message: err.message,
    });
  }
};


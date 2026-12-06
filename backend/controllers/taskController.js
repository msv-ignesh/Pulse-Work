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
    let getAllTasks;
    if (checkUser === "admin") {
      getAllTasks = await Task.find({ assignedBy: req.user._id })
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
    const { id } = req.params;
    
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
    let totalTasks;
    let totalPendingTasks;
    let totalInProgressTasks;
    let totalCompletedTasks;
    if (req.user.role === "admin") {
      [
        totalTasks,
        totalPendingTasks,
        totalInProgressTasks,
        totalCompletedTasks,
      ] = await Promise.all([
        Task.countDocuments({ assignedBy: req.user._id }),
        Task.countDocuments({ assignedBy: req.user._id, status: "pending" }),
        Task.countDocuments({ assignedBy: req.user._id, status: "in-progress" }),
        Task.countDocuments({ assignedBy: req.user._id, status: "completed" }),
      ]);
    } else {
      [
        totalTasks,
        totalPendingTasks,
        totalInProgressTasks,
        totalCompletedTasks,
      ] = await Promise.all([
        Task.countDocuments({ assignedTo: req.user._id }),
        Task.countDocuments({ assignedTo: req.user._id, status: "pending" }),
        Task.countDocuments({ assignedTo: req.user._id, status: "in-progress" }),
        Task.countDocuments({ assignedTo: req.user._id, status: "completed" }),
      ]);
    }
    return res.status(200).json({
      success: true,
      data: {
        total: totalTasks,
        pending: totalPendingTasks,
        inProgress: totalInProgressTasks,
        completed: totalCompletedTasks,
        role: req.user.role,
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

exports.getTasksByStatus = async (req, res) => {
  try {
    const { status } = req.params;
    if (
      status !== "pending" &&
      status !== "in-progress" &&
      status !== "completed"
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Invalid status value. Allowed values are 'pending', 'in-progress', or 'completed'.",
      });
    }
    const user = req.user;
    let tasks;
    if (user.role === "admin") {
      tasks = await Task.find({ assignedBy: user._id, status: status });
    } else {
      tasks = await Task.find({ assignedTo: user._id, status: status });
    }
    return res.status(200).json({
      success: true,
      data: tasks,
    });
  } catch (err) {
    return res.status(404).json({
      success: false,
      message: err.message,
    });
  }
};

exports.getTasksByPriority = async (req, res) => {
  try {
    const { priority } = req.params;
    if (priority !== "low" && priority !== "medium" && priority !== "high") {
      return res.status(400).json({
        success: false,
        message:
          "Invalid priority value. Allowed values are 'low', 'medium', or 'high'.",
      });
    }
    const user = req.user;
    let tasks;
    if (user.role === "admin") {
      tasks = await Task.find({ assignedBy: user._id, priority: priority });
    }
    else {
      tasks = await Task.find({ assignedTo: user._id, priority: priority });
    }
    return res.status(200).json({
      success: true,
      data: tasks,
    });
  }
  catch (err) {
    return res.status(404).json({
      success: false,
      message: err.message,
    });
  }
};

exports.updateTaskStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    if(req.user.role !== "user") {
      return res.status(403).json({
        success: false,
        message: "Only users can update task status",
      });
    }
    if (status !== "pending" && status !== "in-progress" && status !== "completed") {
      return res.status(400).json({
        success: false,
        message:
          "Invalid status value. Allowed values are 'pending', 'in-progress', or 'completed'.",
      });
    }
    const task = await Task.findOne({ _id: id, assignedTo: req.user._id });
    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }
    task.status = status;
    await task.save();
    return res.status(200).json({
      success: true,
      message: "Task status updated successfully",
    });
  }
  catch (err) {
    return res.status(404).json({
      success: false,
      message: err.message,
    });
  }
}

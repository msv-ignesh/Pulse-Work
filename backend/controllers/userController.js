const User = require("../models/user");
const bcrypt = require("bcrypt");

exports.createUser = async (req, res) => {
  try {
    const { email, name, password } = req.body;
    if (!email || !name || !password) {
      return res.status(400).json({
        success: false,
        message: "Please provide all the required fields",
      });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const createUser = await User.create({
      email: email.trim().toLowerCase(),
      name: name.trim(),
      password: hashedPassword,
      status: true,
      role: "user",
    });
    return res.status(200).json({
      success: true,
      message: "User created successfully",
      data: {
        id: createUser._id,
        name: createUser.name,
        email: createUser.email,
        role: createUser.role,
      },
    });
  } catch (err) {
    console.error("Failed to create user:", err);
    if (err.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists",
      });
    }
    return res.status(500).json({
      success: false,
      message: err.message || "Internal server error",
    });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find({ role: "user" }).select("-password");
    return res.status(200).json({
      success: true,
      data: users,
    });
  } catch (err) {
    console.error("Failed to fetch users:", err);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

exports.updateUserStatus = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Please provide userId",
      });
    }

    const checkUser = await User.findById(id);

    if (!checkUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    if (checkUser.role !== "user") {
      return res.status(400).json({
        success: false,
        message: "Only user accounts can be blocked or unblocked",
      });
    }

    if (typeof req.body.status !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "Status must be true or false",
      });
    }
    await User.findByIdAndUpdate(
      id,
      { status: req.body.status },
      { new: true, runValidators: true },
    );
    return res.status(200).json({
      success: true,
      message: "User status updated successfully",
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

exports.updateCurrentUser = async (req, res) => {
  try {
    const name = String(req.body.name || "").trim();

    if (!name) {
      return res.status(400).json({ message: "Name required" });
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name },
      { new: true, runValidators: true },
    )
      .select("-password")
      .lean();

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({ user });
  } catch (err) {
    console.error("Update current user failed:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findOneAndDelete({ _id: id, role: "user" });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    return res.status(200).json({
      success: true,
      message: "User deleted successfully",
    });
  } catch (err) {
    console.error("Failed to delete user:", err);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

exports.getPendingAdminRequests = async (req, res) => {
  try {
    const requests = await User.find({ role: "admin", approvalStatus: "pending" })
      .select("name email createdAt")
      .sort({ _id: 1 });
    return res.status(200).json({ success: true, data: requests });
  } catch (err) {
    console.error("Failed to load admin requests:", err);
    return res.status(500).json({
      success: false,
      message: "Could not load admin requests",
    });
  }
};

exports.decideAdminRequest = async (req, res) => {
  try {
    const { id } = req.params;
    const { decision } = req.body;
    if (!["approve", "reject"].includes(decision)) {
      return res.status(400).json({
        success: false,
        message: "Decision must be approve or reject",
      });
    }
    const request = await User.findOne({
      _id: id,
      role: "admin",
      approvalStatus: "pending",
    });
    if (!request) {
      return res.status(404).json({
        success: false,
        message: "Pending admin request not found",
      });
    }
    request.approvalStatus = decision === "approve" ? "approved" : "rejected";
    request.status = decision === "approve";
    await request.save();
    return res.status(200).json({
      success: true,
      message:
        decision === "approve"
          ? "Admin request approved"
          : "Admin request rejected",
    });
  } catch (err) {
    console.error("Failed to decide admin request:", err);
    return res.status(500).json({
      success: false,
      message: "Could not update admin request",
    });
  }
};

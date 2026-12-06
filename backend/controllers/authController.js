const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require("dotenv").config();

exports.loginFunction = async (req, res) => {
  const maxAge = process.env.MAX_AGE;
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please provide all the details",
      });
    }
    const checkUser = await User.findOne({ email: email.trim().toLowerCase() });
    if (!checkUser) {
      return res.status(404).json({
        success: false,
        message: "Invalid credentials",
      });
    }
    if ((await bcrypt.compare(password, checkUser.password)) == false) {
      return res.status(404).json({
        success: false,
        message: "Invalid credentials",
      });
    }
    if (
      checkUser.role === "admin" &&
      checkUser.approvalStatus === "pending"
    ) {
      return res.status(403).json({
        success: false,
        message: "Admin request is awaiting first admin approval",
      });
    }
    if (
      checkUser.role === "admin" &&
      checkUser.approvalStatus === "rejected"
    ) {
      return res.status(403).json({
        success: false,
        message: "Admin request was not approved",
      });
    }
    if (!checkUser.status) {
      return res.status(403).json({
        success: false,
        message: "Account is inactive",
      });
    }
    const token = jwt.sign({ id: checkUser._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });
    res.cookie("pulseworks_token", token, {
      httpOnly: true,
      maxAge: maxAge,
      secure: true,
      sameSite: "lax",
    });
    return res.status(200).json({
      success: true,
      message: "User logged in successfully",
      user: {
        id: checkUser._id,
        name: checkUser.name,
        email: checkUser.email,
        role: checkUser.role,
      },
      token: token,
    });
  } catch (err) {
    return res.status(404).json({
      success: false,
      message: "Bad request",
    });
  }
};
exports.logoutFunction = async (req, res) => {
  try {
    res.clearCookie("pulseworks_token");
    return res.status(200).json({
      success: true,
      message: "User logged out successfully",
    });
  } catch (err) {
    return res.status(404).json({
      success: false,
      message: "Bad request",
    });
  }
};

exports.getCurrentUser = async (req, res) => {
  try {
    return res.status(200).json({ user: req.user });
  } catch (err) {
    console.error("Get current user failed:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
};

exports.adminRegisterFunction = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!email?.trim() || !name?.trim() || !password) {
      return res.status(400).json({
        success: false,
        message: "Please provide all the required fields",
      });
    }
    const firstAdmin = !(await User.exists({ role: "admin" }));
    const hashedPassword = await bcrypt.hash(password, 10);
    const createUser = await User.create({
      email: email.trim().toLowerCase(),
      name: name.trim(),
      password: hashedPassword,
      role: "admin",
      status: firstAdmin,
      approvalStatus: firstAdmin ? "approved" : "pending",
      isSuperAdmin: firstAdmin,
    });
    return res.status(200).json({
      success: true,
      message: firstAdmin
        ? "First admin created successfully. You can now log in."
        : "Admin request submitted. It will be reviewed by the first admin.",
      data: {
        id: createUser._id,
        name: createUser.name,
        email: createUser.email,
        role: createUser.role,
        approvalStatus: createUser.approvalStatus,
      },
    });
  } catch (err) {
    console.error("Failed to create admin:", err);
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

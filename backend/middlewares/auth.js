const jwt = require("jsonwebtoken");
const User = require("../models/user");
exports.auth = async (req, res, next) => {
  try {
    const token = req.cookies?.pulseworks_token;
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized access",
      });
    }
    const p = jwt.verify(token, process.env.JWT_SECRET);
    if (!p) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized access",
      });
    }
    const user = await User.findById(p.id).select("-password");
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "No user found",
      });
    }
    if (user.role === "admin" && user.approvalStatus !== "approved") {
      return res.status(403).json({
        success: false,
        message: "Admin account is not approved",
      });
    }
    req.user = user;
    next();
  } catch (err) {
    console.error("Authentication failed:", err);
    return res.status(401).json({
      success: false,
      message: err.message,
    });
  }
};

exports.authAdmin = async (req, res, next) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(401).json({
        success: false,
        message: "This route is only for admins",
      });
    }
    next();
  } catch (err) {
    return res.status(404).json({
      success: false,
      message: err.message,
    });
  }
};

exports.authUser = async (req, res, next) => {
  try {
    if (req.user.role !== "user") {
      return res.status(401).json({
        success: false,
        message: "This route is only for users",
      });
    }
    next();
  } catch (err) {
    return res.status(404).json({
      success: false,
      message: err.message,
    });
  }
};

exports.authSuperAdmin = (req, res, next) => {
  if (req.user?.role !== "admin" || !req.user.isSuperAdmin) {
    return res.status(403).json({
      success: false,
      message: "Only the first admin can manage admin requests",
    });
  }
  next();
};

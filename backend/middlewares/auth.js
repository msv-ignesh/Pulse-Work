const jwt = require("jsonwebtoken");
const db = require("../db/db");

exports.auth = async (req, res, next) => {
  try {
    const token = req.cookies?.pulseworks_token;
    if (!token) return res.status(401).json({ success: false, message: "Unauthorized access" });
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const { rows } = await db.query(
      "SELECT id, email, name, status, role, approval_status AS \"approvalStatus\", is_super_admin AS \"isSuperAdmin\", created_at AS \"createdAt\", updated_at AS \"updatedAt\" FROM users WHERE id = $1",
      [payload.id],
    );
    const user = rows[0];
    if (!user) return res.status(401).json({ success: false, message: "No user found" });
    if (user.role === "admin" && user.approvalStatus !== "approved") {
      return res.status(403).json({ success: false, message: "Admin account is not approved" });
    }
    user._id = user.id;
    req.user = user;
    next();
  } catch (err) {
    console.error("Authentication failed:", err);
    return res.status(401).json({ success: false, message: err.message });
  }
};

exports.authAdmin = (req, res, next) => req.user.role !== "admin"
  ? res.status(401).json({ success: false, message: "This route is only for admins" }) : next();
exports.authUser = (req, res, next) => req.user.role !== "user"
  ? res.status(401).json({ success: false, message: "This route is only for users" }) : next();
exports.authSuperAdmin = (req, res, next) => {
  if (req.user?.role !== "admin" || !req.user.isSuperAdmin) {
    return res.status(403).json({ success: false, message: "Only the first admin can manage admin requests" });
  }
  next();
};

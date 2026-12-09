const db = require("../db/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.loginFunction = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ success: false, message: "Please provide all the details" });
    const { rows } = await db.query("SELECT * FROM users WHERE email = $1", [email.trim().toLowerCase()]);
    const user = rows[0];
    if (!user || !(await bcrypt.compare(password, user.password))) return res.status(404).json({ success: false, message: "Invalid credentials" });
    if (user.role === "admin" && user.approval_status === "pending") return res.status(403).json({ success: false, message: "Admin request is awaiting first admin approval" });
    if (user.role === "admin" && user.approval_status === "rejected") return res.status(403).json({ success: false, message: "Admin request was not approved" });
    if (!user.status) return res.status(403).json({ success: false, message: "Account is inactive" });
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: "1h" });
    res.cookie("pulseworks_token", token, { httpOnly: true, maxAge: Number(process.env.MAX_AGE || 3600000), secure: process.env.COOKIE_SECURE !== "false", sameSite: process.env.COOKIE_SAME_SITE || "lax" });
    return res.status(200).json({ success: true, message: "User logged in successfully", user: { id: user.id, name: user.name, email: user.email, role: user.role }, token });
  } catch (err) {
    console.error("Login failed:", err);
    return res.status(500).json({ success: false, message: "Bad request" });
  }
};

exports.logoutFunction = async (_req, res) => {
  res.clearCookie("pulseworks_token", { httpOnly: true, secure: process.env.COOKIE_SECURE !== "false", sameSite: process.env.COOKIE_SAME_SITE || "lax" });
  return res.status(200).json({ success: true, message: "User logged out successfully" });
};
exports.getCurrentUser = (req, res) => res.status(200).json({ user: req.user });

exports.adminRegisterFunction = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!email?.trim() || !name?.trim() || !password) return res.status(400).json({ success: false, message: "Please provide all the required fields" });
    const hashedPassword = await bcrypt.hash(password, 10);
    const { rows } = await db.query(
      `WITH lock_admins AS (SELECT pg_advisory_xact_lock(781204)), first_admin AS (
         SELECT NOT EXISTS (SELECT 1 FROM users WHERE role = 'admin') AS value FROM lock_admins
       )
       INSERT INTO users (email, name, password, role, status, approval_status, is_super_admin)
       SELECT $1, $2, $3, 'admin', value, CASE WHEN value THEN 'approved' ELSE 'pending' END, value FROM first_admin
       RETURNING id, name, email, role, approval_status AS "approvalStatus", status, is_super_admin AS "isSuperAdmin"`,
      [email.trim().toLowerCase(), name.trim(), hashedPassword],
    );
    const user = rows[0];
    return res.status(200).json({ success: true, message: user.isSuperAdmin ? "First admin created successfully. You can now log in." : "Admin request submitted. It will be reviewed by the first admin.", data: { id: user.id, name: user.name, email: user.email, role: user.role, approvalStatus: user.approvalStatus } });
  } catch (err) {
    console.error("Failed to create admin:", err);
    if (err.code === "23505") return res.status(409).json({ success: false, message: "An account with this email already exists" });
    return res.status(500).json({ success: false, message: err.message || "Internal server error" });
  }
};

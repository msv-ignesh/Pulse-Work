const db = require("../db/db");
const bcrypt = require("bcrypt");

const publicUser = `id AS "_id", name, email, role, status, approval_status AS "approvalStatus", is_super_admin AS "isSuperAdmin", created_at AS "createdAt", updated_at AS "updatedAt"`;

exports.createUser = async (req, res) => {
  try {
    const { email, name, password } = req.body;
    if (!email || !name || !password) return res.status(400).json({ success: false, message: "Please provide all the required fields" });
    const hashedPassword = await bcrypt.hash(password, 10);
    const { rows } = await db.query("INSERT INTO users (email, name, password, role) VALUES ($1, $2, $3, 'user') RETURNING id, name, email, role", [email.trim().toLowerCase(), name.trim(), hashedPassword]);
    const user = rows[0];
    return res.status(200).json({ success: true, message: "User created successfully", data: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    console.error("Failed to create user:", err);
    if (err.code === "23505") return res.status(409).json({ success: false, message: "An account with this email already exists" });
    return res.status(500).json({ success: false, message: err.message || "Internal server error" });
  }
};

exports.getAllUsers = async (_req, res) => {
  try {
    const { rows } = await db.query(`SELECT ${publicUser} FROM users WHERE role = 'user' ORDER BY created_at`);
    return res.status(200).json({ success: true, data: rows });
  } catch (err) {
    console.error("Failed to fetch users:", err);
    return res.status(500).json({ success: false, message: "Internal server error" });
  }
};

exports.updateUserStatus = async (req, res) => {
  try {
    if (typeof req.body.status !== "boolean") return res.status(400).json({ success: false, message: "Status must be true or false" });
    const { rowCount } = await db.query("UPDATE users SET status = $1, updated_at = now() WHERE id = $2 AND role = 'user'", [req.body.status, req.params.id]);
    if (!rowCount) return res.status(404).json({ success: false, message: "User not found" });
    return res.status(200).json({ success: true, message: "User status updated successfully" });
  } catch (err) { return res.status(500).json({ success: false, message: "Internal server error" }); }
};

exports.updateCurrentUser = async (req, res) => {
  try {
    const name = String(req.body.name || "").trim();
    if (!name) return res.status(400).json({ message: "Name required" });
    const { rows } = await db.query(`UPDATE users SET name = $1, updated_at = now() WHERE id = $2 RETURNING ${publicUser}`, [name, req.user.id]);
    if (!rows[0]) return res.status(404).json({ message: "User not found" });
    return res.status(200).json({ user: rows[0] });
  } catch (err) {
    console.error("Update current user failed:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const { rowCount } = await db.query("DELETE FROM users WHERE id = $1 AND role = 'user'", [req.params.id]);
    if (!rowCount) return res.status(404).json({ success: false, message: "User not found" });
    return res.status(200).json({ success: true, message: "User deleted successfully" });
  } catch (err) {
    console.error("Failed to delete user:", err);
    return res.status(500).json({ success: false, message: "Internal server error" });
  }
};

exports.getPendingAdminRequests = async (_req, res) => {
  try {
    const { rows } = await db.query(`SELECT id AS "_id", name, email, created_at AS "createdAt" FROM users WHERE role = 'admin' AND approval_status = 'pending' ORDER BY created_at`);
    return res.status(200).json({ success: true, data: rows });
  } catch (err) {
    console.error("Failed to load admin requests:", err);
    return res.status(500).json({ success: false, message: "Could not load admin requests" });
  }
};

exports.decideAdminRequest = async (req, res) => {
  try {
    const { decision } = req.body;
    if (!["approve", "reject"].includes(decision)) return res.status(400).json({ success: false, message: "Decision must be approve or reject" });
    const approvalStatus = decision === "approve" ? "approved" : "rejected";
    const { rowCount } = await db.query("UPDATE users SET approval_status = $1, status = $2, updated_at = now() WHERE id = $3 AND role = 'admin' AND approval_status = 'pending'", [approvalStatus, decision === "approve", req.params.id]);
    if (!rowCount) return res.status(404).json({ success: false, message: "Pending admin request not found" });
    return res.status(200).json({ success: true, message: decision === "approve" ? "Admin request approved" : "Admin request rejected" });
  } catch (err) {
    console.error("Failed to decide admin request:", err);
    return res.status(500).json({ success: false, message: "Could not update admin request" });
  }
};

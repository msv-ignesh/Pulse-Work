const db = require("../db/db");

const taskSelect = `t.id AS "_id", t.title, t.description, t.priority, t.status, t.created_at AS "createdAt", t.updated_at AS "updatedAt",
  CASE WHEN assignee.id IS NULL THEN NULL ELSE json_build_object('id', assignee.id, '_id', assignee.id, 'name', assignee.name, 'email', assignee.email) END AS "assignedTo",
  CASE WHEN creator.id IS NULL THEN NULL ELSE json_build_object('id', creator.id, '_id', creator.id, 'name', creator.name, 'email', creator.email) END AS "assignedBy"`;
const taskJoins = "FROM tasks t LEFT JOIN users assignee ON assignee.id = t.assigned_to LEFT JOIN users creator ON creator.id = t.assigned_by";
const taskScope = (user) => user.role === "admin" ? ["t.assigned_by", user.id] : ["t.assigned_to", user.id];

exports.createTask = async (req, res) => {
  try {
    const { title, description, priority, assignedTo } = req.body;
    if (!title || !description || !priority || !assignedTo) return res.status(400).json({ success: false, message: "Please provide all the required fields" });
    if (!["low", "medium", "high"].includes(priority)) return res.status(400).json({ success: false, message: "Invalid priority" });
    const { rows: users } = await db.query("SELECT id, status FROM users WHERE id = $1 AND role = 'user'", [assignedTo]);
    if (!users[0]) return res.status(404).json({ success: false, message: "User not found" });
    if (!users[0].status) return res.status(400).json({ success: false, message: "User is inactive" });
    const { rows } = await db.query(`WITH inserted AS (INSERT INTO tasks (title, description, priority, assigned_to, assigned_by) VALUES ($1, $2, $3, $4, $5) RETURNING *) SELECT t.id AS "_id", t.title, t.description, t.priority, t.status, t.created_at AS "createdAt", t.updated_at AS "updatedAt", json_build_object('id', a.id, '_id', a.id, 'name', a.name, 'email', a.email) AS "assignedTo", json_build_object('id', c.id, '_id', c.id, 'name', c.name, 'email', c.email) AS "assignedBy" FROM inserted t JOIN users a ON a.id = t.assigned_to JOIN users c ON c.id = t.assigned_by`, [title, description, priority, assignedTo, req.user.id]);
    return res.status(200).json({ success: true, message: "Task created successfully", data: rows[0] });
  } catch (err) {
    return res.status(400).json({ success: false, message: err.message });
  }
};

exports.getTask = async (req, res) => {
  try {
    const [column, id] = taskScope(req.user);
    const { rows } = await db.query(`SELECT ${taskSelect} ${taskJoins} WHERE ${column} = $1 ORDER BY t.created_at DESC`, [id]);
    return res.status(200).json({ success: true, data: rows, message: "Tasks fetched successfully" });
  } catch (err) { return res.status(500).json({ success: false, message: err.message }); }
};

exports.deleteTask = async (req, res) => {
  try {
    const { rowCount } = await db.query("DELETE FROM tasks WHERE id = $1 AND assigned_by = $2", [req.params.id, req.user.id]);
    if (!rowCount) return res.status(404).json({ success: false, message: "Task not found" });
    return res.status(200).json({ success: true, message: "Task deleted successfully" });
  } catch (err) { return res.status(400).json({ success: false, message: err.message }); }
};

exports.getAllTaskStats = async (req, res) => {
  try {
    const [column, id] = taskScope(req.user);
    const { rows } = await db.query(`SELECT COUNT(*)::int AS total, COUNT(*) FILTER (WHERE status = 'pending')::int AS pending, COUNT(*) FILTER (WHERE status = 'in-progress')::int AS "inProgress", COUNT(*) FILTER (WHERE status = 'completed')::int AS completed FROM tasks WHERE ${column.replace("t.", "")} = $1`, [id]);
    return res.status(200).json({ success: true, data: { ...rows[0], role: req.user.role }, message: "Task stats fetched successfully" });
  } catch (err) { return res.status(500).json({ success: false, message: err.message }); }
};

exports.lastFiveTasks = async (req, res) => {
  try {
    const [column, id] = taskScope(req.user);
    const { rows } = await db.query(`SELECT ${taskSelect} ${taskJoins} WHERE ${column} = $1 ORDER BY t.created_at DESC LIMIT 5`, [id]);
    return res.status(200).json({ success: true, data: rows, message: rows.length ? "Recent tasks fetched successfully" : "No recent tasks found" });
  } catch (err) { return res.status(500).json({ success: false, message: err.message }); }
};

exports.getTasksByStatus = async (req, res) => {
  const { status } = req.params;
  if (!["pending", "in-progress", "completed"].includes(status)) return res.status(400).json({ success: false, message: "Invalid status value. Allowed values are 'pending', 'in-progress', or 'completed'." });
  try {
    const [column, id] = taskScope(req.user);
    const { rows } = await db.query(`SELECT ${taskSelect} ${taskJoins} WHERE ${column} = $1 AND t.status = $2 ORDER BY t.created_at DESC`, [id, status]);
    return res.status(200).json({ success: true, data: rows });
  } catch (err) { return res.status(500).json({ success: false, message: err.message }); }
};

exports.getTasksByPriority = async (req, res) => {
  const { priority } = req.params;
  if (!["low", "medium", "high"].includes(priority)) return res.status(400).json({ success: false, message: "Invalid priority value. Allowed values are 'low', 'medium', or 'high'." });
  try {
    const [column, id] = taskScope(req.user);
    const { rows } = await db.query(`SELECT ${taskSelect} ${taskJoins} WHERE ${column} = $1 AND t.priority = $2 ORDER BY t.created_at DESC`, [id, priority]);
    return res.status(200).json({ success: true, data: rows });
  } catch (err) { return res.status(500).json({ success: false, message: err.message }); }
};

exports.updateTaskStatus = async (req, res) => {
  const { status } = req.body;
  if (!["pending", "in-progress", "completed"].includes(status)) return res.status(400).json({ success: false, message: "Invalid status value. Allowed values are 'pending', 'in-progress', or 'completed'." });
  try {
    const { rowCount } = await db.query("UPDATE tasks SET status = $1, updated_at = now() WHERE id = $2 AND assigned_to = $3", [status, req.params.id, req.user.id]);
    if (!rowCount) return res.status(404).json({ success: false, message: "Task not found" });
    return res.status(200).json({ success: true, message: "Task status updated successfully" });
  } catch (err) { return res.status(400).json({ success: false, message: err.message }); }
};

const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_SSL === "false" ? false : { rejectUnauthorized: false },
  max: Number(process.env.DATABASE_POOL_SIZE || 10),
});

pool.on("error", (error) => console.error("Unexpected database error:", error));

exports.query = (text, params) => pool.query(text, params);
exports.connect = async () => {
  try {
    await pool.query("SELECT 1");
    console.log("Supabase Postgres connection is successful");
  } catch (error) {
    console.error("Database connection failed:", error);
    throw error;
  }
};
exports.close = () => pool.end();

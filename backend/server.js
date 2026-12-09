const express = require("express");
const app = express();
const data = require("./db/db");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const authRoutes = require("./routes/auth");
const taskRoutes = require("./routes/task");
const userRoutes = require("./routes/user");
require("dotenv").config();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(
  cors({
    origin: process.env.FRONTEND_ORIGIN || "http://localhost:5173",

    credentials: true,
  }),
);
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/task", taskRoutes);
app.use("/api/v1/user", userRoutes);
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "The data is running properly",
  });
});

if (require.main === module) {
  const start = async () => {
    await data.connect();
    app.listen(process.env.PORT || 20000, () => console.log("APP is running"));
  };
  start().catch((err) => {
    console.error("Server startup failed:", err);
    process.exit(1);
  });
}

module.exports = app;

const express = require("express");
const { auth } = require("../middlewares/auth");
const {
  loginFunction,
  logoutFunction,
  getCurrentUser,
  adminRegisterFunction,
} = require("../controllers/authController");

const router = express.Router();
router.post("/login", loginFunction);
router.post("/logout", auth, logoutFunction);
router.get("/me", auth, getCurrentUser);
router.post("/register", adminRegisterFunction);
module.exports = router;

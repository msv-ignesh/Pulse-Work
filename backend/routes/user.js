const express = require("express");
const { auth, authAdmin, authSuperAdmin } = require("../middlewares/auth");
const {
  createUser,
  getAllUsers,
  updateCurrentUser,
  deleteUser,
  updateUserStatus,
  getPendingAdminRequests,
  decideAdminRequest,
} = require("../controllers/userController");

const router = express.Router();
router.post("/createUser", auth, authAdmin, createUser);
router.get("/getAllUsers", auth, authAdmin, getAllUsers);
router.patch("/updateUserStatus/:id", auth, authAdmin, updateUserStatus);
router.patch("/me", auth, updateCurrentUser);
router.get("/admin-requests", auth, authSuperAdmin, getPendingAdminRequests);
router.patch("/admin-requests/:id", auth, authSuperAdmin, decideAdminRequest);
router.delete("/deleteUser/:id", auth, authAdmin, deleteUser);

module.exports = router;

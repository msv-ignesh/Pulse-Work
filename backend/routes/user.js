const express = require("express");
const { auth, authAdmin } = require("../middlewares/auth");
const router = express.Router();
const { createUser, getAllUsers, updateUserStatus, updateUserName, deleteUser } = require("../controllers/userController");
router.post("/createUser", auth, authAdmin, createUser);
router.get("/getAllUsers", auth, authAdmin, getAllUsers);
router.post("/updateUserStatus/:id", auth, authAdmin, updateUserStatus);
router.put("/updateUserName", auth, updateUserName);
router.delete("/deleteUser/:id", auth, authAdmin, deleteUser);

module.exports = router;

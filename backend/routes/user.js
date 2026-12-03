const express = require("express");
const router = express.Router();
const { createUser, getAllUsers, updateUserStatus, deleteUser } = require("../controllers/userController");
router.post("/createUser", createUser);
router.get("/getAllUsers", getAllUsers);
router.post("/updateUserStatus/:id", updateUserStatus);
router.delete("/deleteUser/:id", deleteUser);

module.exports = router;

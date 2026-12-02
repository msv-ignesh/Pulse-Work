const express = require("express");
const router = express.Router();
const { createUser, getAllUsers, blockUser, deleteUser } = require("../controllers/userController");
router.post("/createUser", createUser);
router.get("/getAllUsers", getAllUsers);
router.post("/blockUser/:id", blockUser);
router.delete("/deleteUser/:id", deleteUser);

module.exports = router;

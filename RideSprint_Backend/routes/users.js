const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");

// Controller import karo
const {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
  loginUser,
  resetPassword
} = require("../Controllers/UserController");

// LOGIN
router.post("/login", loginUser);

// CREATE (Register)
router.post("/", createUser);

// GET ALL USERS
router.get("/", authMiddleware, getUsers);

// GET USER BY ID
router.get("/:id", authMiddleware, getUserById);

// UPDATE USER
router.put("/:id", authMiddleware, updateUser);

// DELETE USER
router.delete("/:id", authMiddleware, deleteUser);

// Password reset route
router.post("/reset-password", resetPassword);


module.exports = router;
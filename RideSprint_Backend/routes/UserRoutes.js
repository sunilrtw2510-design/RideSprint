const express = require("express");
const router = express.Router();
const userController = require("../Controllers/UserController");
const authMiddleware = require("../middleware/authMiddleware");

// REGISTER
router.post("/", userController.createUser);

// LOGIN
router.post("/login", userController.loginUser);

// READ ALL
router.get("/", authMiddleware, userController.getUsers);

// READ SINGLE
router.get("/:id", authMiddleware, userController.getUserById);

// UPDATE
router.put("/:id", authMiddleware, userController.updateUser);

// DELETE
router.delete("/:id", authMiddleware, userController.deleteUser);

// Password reset route
router.post("/resetpassword", userController.resetPassword);

module.exports = router;
const express = require("express");
const router = express.Router();

const adminController = require("../Controllers/AdminController");
const authMiddleware = require("../middleware/authMiddleware"); // ✅ add this
const { createPage } = require("../Controllers/PageController"); // ✅ add this

// ===== ADMIN ROUTES =====

// LOGIN (ALWAYS ABOVE :id)
router.post("/login", adminController.loginAdmin);

// CREATE
router.post("/", adminController.createAdmin);

// CHANGE PASSWORD (PROTECTED)
router.post("/change-password", authMiddleware, adminController.changePassword);

// READ ALL
router.get("/", adminController.getAdmins);

// READ SINGLE
router.get("/:id", adminController.getAdminById);

// UPDATE
router.put("/:id", adminController.updateAdmin);

// DELETE
router.delete("/:id", adminController.deleteAdmin);


// ===== PROTECTED PAGE ROUTE =====

// 🔒 Only logged-in admin can create/update page
router.post("/pages", authMiddleware, createPage);

module.exports = router;
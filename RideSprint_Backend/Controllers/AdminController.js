const Admin = require("../Model/AdminTbl");

const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const JWT_SECRET = process.env.JWT_SECRET || "SECRET_KEY";

const normalizeAdminCredentials = (body = {}) => {
  const loginId = (body.email || body.UserName || "").trim();
  const password = (body.password || body.Password || "").trim();
  return { loginId, password };
};

exports.loginAdmin = async (req, res) => {
  try {
    const { loginId, password } = normalizeAdminCredentials(req.body);

    if (!loginId || !password) {
      return res.status(400).json({ message: "Email/username and password are required" });
    }

    const admin = await Admin.findOne({
      $or: [
        { UserName: loginId },
        { email: loginId }
      ]
    });

    if (!admin) {
      return res.status(400).json({ message: "Invalid email or username" });
    }

    const isMatch = await bcrypt.compare(password, admin.Password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }

    const token = jwt.sign(
      { id: admin._id },
      JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      message: "Login successful",
      token,
      admin
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// CREATE Admin
exports.createAdmin = async (req, res) => {
  try {
    const { loginId, password } = normalizeAdminCredentials(req.body);

    if (!loginId || !password) {
      return res.status(400).json({ message: "Email/username and password are required" });
    }

    const admin = await Admin.create({
      UserName: loginId,
      Password: password
    });

    res.status(201).json(admin);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// CHANGE Admin Password
exports.changePassword = async (req, res) => {
  try {
    const adminId = req.admin?.id;
    const { oldPassword, newPassword } = req.body;

    if (!adminId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (!oldPassword || !newPassword) {
      return res.status(400).json({ message: "Old password and new password are required" });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({ message: "New password must be at least 6 characters" });
    }

    const admin = await Admin.findById(adminId);

    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }

    const isOldPasswordValid = await bcrypt.compare(oldPassword, admin.Password);

    if (!isOldPasswordValid) {
      return res.status(400).json({ message: "Old password is incorrect" });
    }

    admin.Password = newPassword;
    await admin.save();

    res.status(200).json({ message: "Password changed successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET All Admins
exports.getAdmins = async (req, res) => {
  try {
    const admins = await Admin.find();
    res.status(200).json(admins);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET Single Admin
exports.getAdminById = async (req, res) => {
  try {
    const admin = await Admin.findById(req.params.id);
    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }
    res.status(200).json(admin);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE Admin
exports.updateAdmin = async (req, res) => {
  try {
    const admin = await Admin.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }

    res.status(200).json(admin);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE Admin
exports.deleteAdmin = async (req, res) => {
  try {
    const admin = await Admin.findByIdAndDelete(req.params.id);

    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }

    res.status(200).json({ message: "Admin deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
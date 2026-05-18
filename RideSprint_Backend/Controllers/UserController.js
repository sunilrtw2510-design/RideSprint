const User = require("../Model/UsersTbl");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "SECRET_KEY";


// REGISTER User
exports.createUser = async (req, res) => {
  try {
    const { FullName, EmailId, Password, ...otherData } = req.body;

    // Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(Password, salt);

    const user = await User.create({
      FullName,
      EmailId,
      Password: hashedPassword,
      ...otherData
    });

    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET All Users
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET Single User
exports.getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE User
exports.updateUser = async (req, res) => {
  try {
    req.body.UpdationDate = Date.now();

    // Hash password if it's being updated, otherwise remove it from update body
    if (req.body.Password && req.body.Password.trim() !== "") {
      const salt = await bcrypt.genSalt(10);
      req.body.Password = await bcrypt.hash(req.body.Password, salt);
    } else {
      delete req.body.Password;
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE User
exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// LOGIN User
exports.loginUser = async (req, res) => {
  try {
    const { EmailId, Password } = req.body;

    const user = await User.findOne({ EmailId });

    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // ✅ ADD THIS CHECK 🔥
    if (user.status !== "Active") {
      return res.status(403).json({ message: "Your account is deactivated. Contact admin." });
    }

    const isMatch = await bcrypt.compare(Password, user.Password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const userObj = user.toObject();
    delete userObj.Password;

    const token = jwt.sign(
      {
        id: user._id,
        email: user.EmailId,
        role: "user"
      },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(200).json({
      token,
      user: userObj
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
// RESET PASSWORD
exports.resetPassword = async (req, res) => {
  try {
    const { email, newPassword } = req.body;

    if (!email || !newPassword) {
      return res.status(400).json({ message: "Email and password required" });
    }

    const user = await User.findOne({ EmailId: email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // ✅ HASH PASSWORD (FIX 🔥)
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    user.Password = hashedPassword;
    await user.save();

    res.status(200).json({ message: "Password updated successfully" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
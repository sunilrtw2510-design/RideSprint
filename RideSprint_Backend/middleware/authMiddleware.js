const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "SECRET_KEY";
const LEGACY_JWT_SECRET = "SECRET_KEY";

const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "No token" });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    req.admin = decoded;
    next();
  } catch (err) {
    try {
      const decoded = jwt.verify(token, LEGACY_JWT_SECRET);
      req.user = decoded;
      req.admin = decoded;
      next();
    } catch (legacyErr) {
      res.status(401).json({ message: "Invalid token" });
    }
  }
};

module.exports = authMiddleware;
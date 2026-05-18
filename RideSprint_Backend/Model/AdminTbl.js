const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const adminTbl = new mongoose.Schema({
  UserName: {
    type: String,
    required: true,
    maxlength: 100
  },
  Password: {
    type: String,
    required: true,
    maxlength: 100
  },
  updationDate: {
    type: Date,
    default: Date.now
  }
});

adminTbl.pre("save", async function () {
  if (!this.isModified("Password")) return;

  this.Password = await bcrypt.hash(this.Password, 10);
});

module.exports = mongoose.model("Admin", adminTbl);
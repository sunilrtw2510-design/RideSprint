const { default: mongoose } = require("mongoose");

const userSchema = new mongoose.Schema({
  FullName: {
    type: String,
    required: true
  },
  EmailId: {
    type: String,
    required: true,
    unique: true
  },
  Password: {
    type: String,
    required: true
  },
  ContactNo: {
    type: String,
    maxlength: 10
  },
  dob: {
    type: String
  },
  Address: {
    type: String
  },
  City: {
    type: String
  },
  Country: {
    type: String
  },
  RegDate: {
    type: Date,
    default: Date.now
  },
  UpdationDate: {
    type: Date
  },
  status: {
  type: String,
  enum: ["Active", "Inactive"],
  default: "Active"
}
});

module.exports = mongoose.model("User", userSchema);
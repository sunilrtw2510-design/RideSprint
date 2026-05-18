const { default: mongoose } = require("mongoose");

const contactInfoSchema = new mongoose.Schema({
  Address: {
    type: String
  },
  EmailId: {
    type: String,
    required: true
  },
  ContactNo: {
    type: String,
    required: true,
    maxlength: 11
  }
});

module.exports = mongoose.model("ContactInfo", contactInfoSchema);
const { default: mongoose } = require("mongoose");

const contactQuerySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    maxlength: 100
  },
  EmailId: {
    type: String,
    required: true
  },
  ContactNumber: {
    type: String,
    maxlength: 11
  },
  Message: {
    type: String
  },
  PostingDate: {
    type: Date,
    default: Date.now
  },
  status: {
    type: Number,
    default: 0
  }
});

module.exports = mongoose.model("ContactQuery", contactQuerySchema);
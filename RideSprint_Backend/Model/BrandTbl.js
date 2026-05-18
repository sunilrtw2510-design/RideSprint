const { default: mongoose } = require("mongoose");

const brandSchema = new mongoose.Schema({
  BrandName: {
    type: String,
    required: true,
    maxlength: 120
  },
  CreationDate: {
    type: Date,
    default: Date.now
  },
  UpdationDate: {
    type: Date
  }
});

module.exports = mongoose.model("Brand", brandSchema);
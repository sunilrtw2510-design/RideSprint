const { default: mongoose } = require("mongoose");

const testimonialSchema = new mongoose.Schema({
  UserName: {
    type: String,
    required: true
  },
  UserEmail: {
    type: String,
    required: true
  },
  Testimonial: {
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

module.exports = mongoose.model("Testimonial", testimonialSchema);
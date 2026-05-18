const mongoose = require("mongoose");

const pageSchema = new mongoose.Schema({
  pageName: {
    type: String,
    required: true,
    unique: true // about, terms, privacy, faqs
  },
  content: {
    type: mongoose.Schema.Types.Mixed, // ✅ store full JSON
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model("Page", pageSchema);
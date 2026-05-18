const { default: mongoose } = require("mongoose");

const subscriberSchema = new mongoose.Schema({
  SubscriberEmail: {
    type: String,
    required: true
  },
  PostingDate: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Subscriber", subscriberSchema);
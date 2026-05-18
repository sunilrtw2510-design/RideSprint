const Subscriber = require("../Model/SubscriberTbl");

// CREATE Subscriber
exports.createSubscriber = async (req, res) => {
  try {
    const data = await Subscriber.create(req.body);
    res.status(201).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET All Subscribers
exports.getSubscribers = async (req, res) => {
  try {
    const data = await Subscriber.find();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET Single Subscriber
exports.getSubscriberById = async (req, res) => {
  try {
    const data = await Subscriber.findById(req.params.id);

    if (!data) {
      return res.status(404).json({ message: "Subscriber not found" });
    }

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE Subscriber
exports.deleteSubscriber = async (req, res) => {
  try {
    const data = await Subscriber.findByIdAndDelete(req.params.id);

    if (!data) {
      return res.status(404).json({ message: "Subscriber not found" });
    }

    res.status(200).json({ message: "Subscriber deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
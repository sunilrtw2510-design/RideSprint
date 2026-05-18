const ContactQuery = require("../Model/ContactQueryTbl");

// CREATE Contact Query
exports.createContactQuery = async (req, res) => {
  try {
    const data = await ContactQuery.create(req.body);
    res.status(201).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET All Queries
exports.getContactQueries = async (req, res) => {
  try {
    const data = await ContactQuery.find();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET Single Query
exports.getContactQueryById = async (req, res) => {
  try {
    const data = await ContactQuery.findById(req.params.id);

    if (!data) {
      return res.status(404).json({ message: "Query not found" });
    }

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE Query (status update mostly)
exports.updateContactQuery = async (req, res) => {
  try {
    const data = await ContactQuery.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!data) {
      return res.status(404).json({ message: "Query not found" });
    }

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE Query
exports.deleteContactQuery = async (req, res) => {
  try {
    const data = await ContactQuery.findByIdAndDelete(req.params.id);

    if (!data) {
      return res.status(404).json({ message: "Query not found" });
    }

    res.status(200).json({ message: "Query deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
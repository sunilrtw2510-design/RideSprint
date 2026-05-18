const ContactInfo = require("../Model/ContactInfoTbl");

// CREATE Contact Info
exports.createContactInfo = async (req, res) => {
  try {
    const data = await ContactInfo.create(req.body);
    res.status(201).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET All Contact Info
exports.getContactInfos = async (req, res) => {
  try {
    const data = await ContactInfo.find();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET Single Contact Info
exports.getContactInfoById = async (req, res) => {
  try {
    const data = await ContactInfo.findById(req.params.id);

    if (!data) {
      return res.status(404).json({ message: "Contact info not found" });
    }

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE Contact Info
exports.updateContactInfo = async (req, res) => {
  try {
    const data = await ContactInfo.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!data) {
      return res.status(404).json({ message: "Contact info not found" });
    }

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE Contact Info
exports.deleteContactInfo = async (req, res) => {
  try {
    const data = await ContactInfo.findByIdAndDelete(req.params.id);

    if (!data) {
      return res.status(404).json({ message: "Contact info not found" });
    }

    res.status(200).json({ message: "Contact info deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
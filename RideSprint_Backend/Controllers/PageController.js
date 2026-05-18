const Page = require("../Model/PageTbl");

// CREATE Page
exports.createPage = async (req, res) => {
  try {
    const { pageName, content } = req.body;

    const data = await Page.findOneAndUpdate(
      { pageName },
      { content },
      { new: true, upsert: true } // ✅ magic
    );

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET All Pages
exports.getPages = async (req, res) => {
  try {
    const data = await Page.find();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET Single Page
exports.getPageById = async (req, res) => {
  try {
    const data = await Page.findById(req.params.id);

    if (!data) {
      return res.status(404).json({ message: "Page not found" });
    }

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE Page
exports.updatePage = async (req, res) => {
  try {
    const data = await Page.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!data) {
      return res.status(404).json({ message: "Page not found" });
    }

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE Page
exports.deletePage = async (req, res) => {
  try {
    const data = await Page.findByIdAndDelete(req.params.id);

    if (!data) {
      return res.status(404).json({ message: "Page not found" });
    }

    res.status(200).json({ message: "Page deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getPageByName = async (req, res) => {
  try {
    const { pageName } = req.params;

    const page = await Page.findOne({ pageName });

    if (!page) {
      return res.status(404).json({ message: "Page not found" });
    }

    res.status(200).json(page);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
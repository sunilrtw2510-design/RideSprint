const Testimonial = require("../Model/TestimonialsTbl");

// CREATE Testimonial
exports.createTestimonial = async (req, res) => {
  try {
    const data = await Testimonial.create(req.body);
    res.status(201).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET All Testimonials
exports.getTestimonials = async (req, res) => {
  try {
    const data = await Testimonial.find();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET Single Testimonial
exports.getTestimonialById = async (req, res) => {
  try {
    const data = await Testimonial.findById(req.params.id);

    if (!data) {
      return res.status(404).json({ message: "Testimonial not found" });
    }

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE Testimonial (mainly status change)
exports.updateTestimonial = async (req, res) => {
  try {
    const data = await Testimonial.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!data) {
      return res.status(404).json({ message: "Testimonial not found" });
    }

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE Testimonial
exports.deleteTestimonial = async (req, res) => {
  try {
    const data = await Testimonial.findByIdAndDelete(req.params.id);

    if (!data) {
      return res.status(404).json({ message: "Testimonial not found" });
    }

    res.status(200).json({ message: "Testimonial deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
const express = require("express");
const router = express.Router();
const testimonialController = require("../Controllers/TestimonialsController");

// CREATE
router.post("/", testimonialController.createTestimonial);

// READ ALL
router.get("/", testimonialController.getTestimonials);

// READ SINGLE
router.get("/:id", testimonialController.getTestimonialById);

// UPDATE
router.put("/:id", testimonialController.updateTestimonial);

// DELETE
router.delete("/:id", testimonialController.deleteTestimonial);

module.exports = router;
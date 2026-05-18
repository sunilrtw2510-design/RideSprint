const express = require("express");
const router = express.Router();
const brandController = require("../Controllers/BrandController");

// CREATE
router.post("/", brandController.createBrand);

// READ ALL
router.get("/", brandController.getBrands);

// READ SINGLE
router.get("/:id", brandController.getBrandById);

// UPDATE
router.put("/:id", brandController.updateBrand);

// DELETE
router.delete("/:id", brandController.deleteBrand);

module.exports = router;
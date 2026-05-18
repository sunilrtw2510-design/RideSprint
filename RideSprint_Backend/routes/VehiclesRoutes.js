const express = require("express");
const router = express.Router();
const vehicleController = require("../Controllers/VehiclesController");
const upload = require("../middleware/upload");

// router.post("/", vehicleController.createVehicle);
router.get("/", vehicleController.getVehicles);
router.get("/:id", vehicleController.getVehicleById);
router.put("/:id", upload.array("images", 4), vehicleController.updateVehicle);
router.delete("/:id", vehicleController.deleteVehicle);

// multi image upload (max 4)
router.post("/", upload.array("images", 4), vehicleController.createVehicle);

module.exports = router;
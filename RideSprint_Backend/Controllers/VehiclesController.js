const Vehicle = require("../Model/VehiclesTbl");

// ➕ Create Vehicle
exports.createVehicle = async (req, res) => {
  try {
    const vehicleData = { ...req.body };

    const uploadedImages = req.files || [];

    if (uploadedImages.length < 1) {
      return res.status(400).json({ error: "Please upload at least 1 vehicle image." });
    }

    if (uploadedImages.length > 4) {
      return res.status(400).json({ error: "Maximum 4 vehicle images are allowed." });
    }

    vehicleData.Vimage1 = uploadedImages[0]?.filename || "";
    vehicleData.Vimage2 = uploadedImages[1]?.filename || "";
    vehicleData.Vimage3 = uploadedImages[2]?.filename || "";
    vehicleData.Vimage4 = uploadedImages[3]?.filename || "";
    vehicleData.Vimage5 = "";

    const vehicle = new Vehicle(vehicleData);
    const saved = await vehicle.save();

    res.status(201).json(saved);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

// 📄 Get All Vehicles
exports.getVehicles = async (req, res) => {
  try {
    const data = await Vehicle.find().populate("VehiclesBrand");
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 🔍 Get Single Vehicle
exports.getVehicleById = async (req, res) => {
  try {
    const data = await Vehicle.findById(req.params.id).populate("VehiclesBrand");
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✏️ Update Vehicle
exports.updateVehicle = async (req, res) => {
  try {
    const existingVehicle = await Vehicle.findById(req.params.id);
    if (!existingVehicle) {
      return res.status(404).json({ error: "Vehicle not found" });
    }

    const updateData = {
      ...req.body,
      UpdationDate: Date.now()
    };

    const currentImages = [
      existingVehicle.Vimage1,
      existingVehicle.Vimage2,
      existingVehicle.Vimage3,
      existingVehicle.Vimage4,
      existingVehicle.Vimage5,
    ].filter(Boolean);

    let retainedImages = currentImages;

    if (req.body.retainedImages) {
      try {
        const parsed = JSON.parse(req.body.retainedImages);
        if (Array.isArray(parsed)) {
          retainedImages = parsed.filter((img) => currentImages.includes(img));
        }
      } catch (error) {
        return res.status(400).json({ error: "Invalid retainedImages format." });
      }
    }

    const uploadedImages = (req.files || []).map((file) => file.filename);
    const finalImages = [...retainedImages, ...uploadedImages];

    if (finalImages.length > 4) {
      return res.status(400).json({ error: "Maximum 4 vehicle images are allowed." });
    }

    if (finalImages.length < 1) {
      return res.status(400).json({ error: "Please keep at least 1 vehicle image." });
    }

    updateData.Vimage1 = finalImages[0] || "";
    updateData.Vimage2 = finalImages[1] || "";
    updateData.Vimage3 = finalImages[2] || "";
    updateData.Vimage4 = finalImages[3] || "";
    updateData.Vimage5 = "";

    delete updateData.retainedImages;

    const updated = await Vehicle.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ❌ Delete Vehicle
exports.deleteVehicle = async (req, res) => {
  try {
    await Vehicle.findByIdAndDelete(req.params.id);
    res.json({ message: "Vehicle deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
const express = require("express");
const router = express.Router();
const contactQueryController = require("../Controllers/ContactQueryController");

// CREATE
router.post("/", contactQueryController.createContactQuery);

// READ ALL
router.get("/", contactQueryController.getContactQueries);

// READ SINGLE
router.get("/:id", contactQueryController.getContactQueryById);

// UPDATE
router.put("/:id", contactQueryController.updateContactQuery);

// DELETE
router.delete("/:id", contactQueryController.deleteContactQuery);

module.exports = router;
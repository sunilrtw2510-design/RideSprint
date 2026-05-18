const express = require("express");
const router = express.Router();
const contactInfoController = require("../Controllers/ContactInfoController");

// CREATE
router.post("/", contactInfoController.createContactInfo);

// READ ALL
router.get("/", contactInfoController.getContactInfos);

// READ SINGLE
router.get("/:id", contactInfoController.getContactInfoById);

// UPDATE
router.put("/:id", contactInfoController.updateContactInfo);

// DELETE
router.delete("/:id", contactInfoController.deleteContactInfo);

module.exports = router;
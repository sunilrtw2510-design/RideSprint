const express = require("express");
const router = express.Router();
const subscriberController = require("../Controllers/SubscriberController");

// CREATE
router.post("/", subscriberController.createSubscriber);

// READ ALL
router.get("/", subscriberController.getSubscribers);

// READ SINGLE
router.get("/:id", subscriberController.getSubscriberById);

// DELETE
router.delete("/:id", subscriberController.deleteSubscriber);

module.exports = router;
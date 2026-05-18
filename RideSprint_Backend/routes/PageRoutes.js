const express = require("express");
const router = express.Router();
const pageController = require("../Controllers/PageController");

router.post("/", pageController.createPage);

router.get("/", pageController.getPages);

// ✅ Specific route pehle
router.get("/name/:pageName", pageController.getPageByName);

// ✅ Then generic id route
router.get("/:id", pageController.getPageById);

router.put("/:id", pageController.updatePage);

router.delete("/:id", pageController.deletePage);


module.exports = router;
const express = require("express");

const router = express.Router();

const auth = require("../Middleware/authMiddleware");
const aiController= require("../Controllers/aiController");

console.log("AI CONTROLLER:", aiController);
console.log("AUTH:", typeof auth);


// AI Career Analysis
router.post("/career-analysis", auth, aiController.careerAnalysis);

module.exports = router;


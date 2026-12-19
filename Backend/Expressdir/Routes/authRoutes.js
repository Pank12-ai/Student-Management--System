const express = require("express");
const router = express.Router();

const {
    register,
    login,
    getMe,
    forgotPassword,
    resetPassword
} = require("../Controllers/authController");

const auth = require("../Middleware/authMiddleware.js");
const { updateMyStudent } = require("../Controllers/studentController.js");

router.get("/me", auth, getMe);
router.put("/me", auth, updateMyStudent);

router.post("/register", register);
router.post("/login", login);

// Forgot password routes
router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);

module.exports = router;

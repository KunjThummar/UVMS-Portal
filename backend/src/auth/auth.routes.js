const express = require("express");

const router = express.Router();

const {
  registerStudent,
  loginStudent,
  registerFaculty,
  loginFaculty,
  loginAdmin,
  login,
  logout,
  getMe,
  forgotPassword,
  resetPassword,
  firstLoginChangePassword,
} = require("./auth.controller");

const authenticate = require("../middleware/authenticate");

// ===============================
// Unified Login Route
// ===============================
router.post("/login", login);

// ===============================
// Student Routes
// ===============================
router.post("/student/register", registerStudent);

router.post("/student/login", loginStudent);

// ===============================
// Faculty Routes
// ===============================
router.post("/faculty/register", registerFaculty);

router.post("/faculty/login", loginFaculty);

// ===============================
// Admin Routes
// ===============================
router.post("/admin/login", loginAdmin);

// ===============================
// Current Logged-in User
// ===============================
router.get("/me", authenticate, getMe);

// ===============================
// Logout Route
// ===============================
router.post("/logout", logout);

// ===============================
// Password Reset Routes
// ===============================
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);
router.post("/first-login-change-password", authenticate, firstLoginChangePassword);

module.exports = router;
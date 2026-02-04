const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");
const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");

// Auth routes
router.post("/auth/register", authController.register);
router.post("/auth/login", authController.login);

// Protected routes
router.get("/dashboard", authMiddleware, authController.dashboard);
router.get(
  "/admin",
  authMiddleware,
  roleMiddleware("admin"),
  authController.admin,
);

module.exports = router;

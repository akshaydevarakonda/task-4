const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

const {
  getUsers,
  getUser,
  updateUser,
  deleteUser,
  dashboardStats,
} = require("../controllers/userController");

router.get("/", auth, admin, getUsers);

router.get("/:id", auth, getUser);

router.put("/:id", auth, updateUser);

router.delete("/:id", auth, admin, deleteUser);

router.get("/dashboard/stats", auth, admin, dashboardStats);
module.exports = router;
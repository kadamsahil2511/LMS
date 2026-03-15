const express = require("express");
const {
  getUsers,
  getTeachers,
  getStudents,
  getUserById,
  updateUserRole,
  deleteUser,
} = require("../controllers/userController");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);

router.get("/", authorize("admin"), getUsers);
router.get("/teachers", getTeachers);
router.get("/students", getStudents);
router.get("/:id", getUserById);
router.put("/:id/role", authorize("admin"), updateUserRole);
router.delete("/:id", authorize("admin"), deleteUser);

module.exports = router;

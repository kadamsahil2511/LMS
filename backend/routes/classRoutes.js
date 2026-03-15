const express = require("express");
const {
  createClass,
  getClasses,
  assignTeacher,
  addStudentToClass,
} = require("../controllers/classController");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);

router.post("/", authorize("admin"), createClass);
router.get("/", getClasses);
router.put("/:id/teacher", authorize("admin"), assignTeacher);
router.put("/:id/students", authorize("teacher", "admin"), addStudentToClass);

module.exports = router;

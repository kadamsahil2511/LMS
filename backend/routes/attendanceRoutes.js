const express = require("express");
const {
  markAttendance,
  getLectureAttendance,
  getStudentAttendanceSummary,
} = require("../controllers/attendanceController");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);

router.post("/", authorize("teacher", "admin"), markAttendance);
router.get("/lecture/:lectureId", getLectureAttendance);
router.get("/student/:studentId", getStudentAttendanceSummary);

module.exports = router;

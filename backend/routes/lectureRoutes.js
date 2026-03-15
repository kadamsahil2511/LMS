const express = require("express");
const {
  createLecture,
  getLectures,
  getLecture,
  getTeacherLectures,
  updateLectureNotes,
} = require("../controllers/lectureController");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);

router.post("/", authorize("teacher", "admin"), createLecture);
router.get("/", getLectures);
router.get("/:id", getLecture);
router.get("/teacher/:teacherId", getTeacherLectures);
router.put("/:id/notes", authorize("teacher"), updateLectureNotes);

module.exports = router;

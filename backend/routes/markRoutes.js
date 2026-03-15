const express = require("express");
const {
  addMarks,
  getMarks,
  getStudentMarks,
  updateMarks,
} = require("../controllers/markController");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);

router.post("/", authorize("teacher", "admin"), addMarks);
router.get("/", authorize("admin"), getMarks);
router.get("/student/:studentId", getStudentMarks);
router.put("/:id", authorize("teacher", "admin"), updateMarks);

module.exports = router;

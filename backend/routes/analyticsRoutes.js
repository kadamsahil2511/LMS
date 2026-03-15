const express = require("express");
const { getStudentAnalytics, checkAndAlert } = require("../controllers/analyticsController");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);

router.get("/student/:studentId", getStudentAnalytics);
router.post("/student/:studentId/alert", authorize("teacher", "admin"), checkAndAlert);

module.exports = router;

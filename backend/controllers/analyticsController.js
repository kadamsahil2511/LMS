const { getPerformanceAnalytics, triggerPerformanceAlert } = require("../services/performanceService");

// @desc    Get performance analytics for a student
// @route   GET /api/analytics/student/:studentId
// @access  Private
const getStudentAnalytics = async (req, res) => {
  try {
    const stats = await getPerformanceAnalytics(req.params.studentId);
    res.status(200).json({ success: true, data: stats });
  } catch (error) {
    res.status(500).json({ success: false, error: "Server Error" });
  }
};

// @desc    Check and trigger alert for student
// @route   POST /api/analytics/student/:studentId/alert
// @access  Private/Teacher/Admin
const checkAndAlert = async (req, res) => {
    try {
        await triggerPerformanceAlert(req.params.studentId);
        res.status(200).json({ success: true, message: "Alert check completed" });
    } catch (error) {
        res.status(500).json({ success: false, error: "Server Error" });
    }
}

module.exports = {
  getStudentAnalytics,
  checkAndAlert
};

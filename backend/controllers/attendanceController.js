const Attendance = require("../models/Attendance");
const Lecture = require("../models/Lecture");

// @desc    Mark attendance for a lecture
// @route   POST /api/attendance
// @access  Private/Teacher
const markAttendance = async (req, res) => {
  const { lectureId, attendanceData } = req.body; // attendanceData: [{ studentId, status }]

  try {
    const lecture = await Lecture.findById(lectureId);
    if (!lecture) {
      return res
        .status(404)
        .json({ success: false, error: "Lecture not found" });
    }

    const attendanceRecords = attendanceData.map((record) => ({
      lecture: lectureId,
      student: record.studentId,
      status: record.status,
    }));

    // Use bulkWrite for efficiency and handling potential duplicates
    const operations = attendanceRecords.map((record) => ({
      updateOne: {
        filter: { lecture: record.lecture, student: record.student },
        update: { $set: record },
        upsert: true,
      },
    }));

    await Attendance.bulkWrite(operations);

    // Mark lecture as attendance recorded
    lecture.attendanceRecorded = true;
    await lecture.save();

    res.status(200).json({ success: true, message: "Attendance updated" });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Get attendance for a lecture
// @route   GET /api/attendance/lecture/:lectureId
// @access  Private
const getLectureAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.find({
      lecture: req.params.lectureId,
    }).populate("student", "name email");
    res.status(200).json({ success: true, data: attendance });
  } catch (error) {
    res.status(500).json({ success: false, error: "Server Error" });
  }
};

// @desc    Get student attendance summary
// @route   GET /api/attendance/student/:studentId
// @access  Private
const getStudentAttendanceSummary = async (req, res) => {
  try {
    const records = await Attendance.find({ student: req.params.studentId });
    const total = records.length;
    const present = records.filter((r) => r.status === "present").length;
    const percentage = total > 0 ? (present / total) * 100 : 0;

    res.status(200).json({
      success: true,
      data: {
        totalLectures: total,
        attendedLectures: present,
        attendancePercentage: percentage.toFixed(2),
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, error: "Server Error" });
  }
};

module.exports = {
  markAttendance,
  getLectureAttendance,
  getStudentAttendanceSummary,
};

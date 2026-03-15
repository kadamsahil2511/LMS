const Mark = require("../models/Mark");

// @desc    Add marks for a student
// @route   POST /api/marks
// @access  Private/Teacher
const addMarks = async (req, res) => {
  try {
    const mark = await Mark.create({
      ...req.body,
      teacher: req.user.id,
    });
    res.status(201).json({ success: true, data: mark });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Get all marks
// @route   GET /api/marks
// @access  Private/Admin
const getMarks = async (req, res) => {
  try {
    const marks = await Mark.find()
      .populate("student", "name email")
      .populate("teacher", "name email");
    res.status(200).json({ success: true, data: marks });
  } catch (error) {
    res.status(500).json({ success: false, error: "Server Error" });
  }
};

// @desc    Get marks for a specific student
// @route   GET /api/marks/student/:studentId
// @access  Private
const getStudentMarks = async (req, res) => {
  try {
    const marks = await Mark.find({ student: req.params.studentId }).populate(
      "teacher",
      "name email"
    );
    res.status(200).json({ success: true, data: marks });
  } catch (error) {
    res.status(500).json({ success: false, error: "Server Error" });
  }
};

// @desc    Update marks
// @route   PUT /api/marks/:id
// @access  Private/Teacher
const updateMarks = async (req, res) => {
  try {
    const mark = await Mark.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!mark) {
      return res.status(404).json({ success: false, error: "Mark not found" });
    }
    res.status(200).json({ success: true, data: mark });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

module.exports = {
  addMarks,
  getMarks,
  getStudentMarks,
  updateMarks,
};

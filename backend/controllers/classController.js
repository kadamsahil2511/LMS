const Class = require("../models/Class");

// @desc    Create new class
// @route   POST /api/classes
// @access  Private/Admin
const createClass = async (req, res) => {
  try {
    const newClass = await Class.create(req.body);
    res.status(201).json({ success: true, data: newClass });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Get all classes
// @route   GET /api/classes
// @access  Private
const getClasses = async (req, res) => {
  try {
    const classes = await Class.find()
      .populate("teacher", "name email")
      .populate("students", "name email");
    res.status(200).json({ success: true, data: classes });
  } catch (error) {
    res.status(500).json({ success: false, error: "Server Error" });
  }
};

// @desc    Assign teacher to class
// @route   PUT /api/classes/:id/teacher
// @access  Private/Admin
const assignTeacher = async (req, res) => {
  try {
    const updatedClass = await Class.findByIdAndUpdate(
      req.params.id,
      { teacher: req.body.teacherId },
      { new: true }
    );
    res.status(200).json({ success: true, data: updatedClass });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Add student to class
// @route   PUT /api/classes/:id/students
// @access  Private/Admin/Teacher
const addStudentToClass = async (req, res) => {
  try {
    const updatedClass = await Class.findByIdAndUpdate(
      req.params.id,
      { $addToSet: { students: req.body.studentId } },
      { new: true }
    );
    res.status(200).json({ success: true, data: updatedClass });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

module.exports = {
  createClass,
  getClasses,
  assignTeacher,
  addStudentToClass,
};

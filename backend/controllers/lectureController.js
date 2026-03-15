const Lecture = require("../models/Lecture");

// @desc    Create new lecture
// @route   POST /api/lectures
// @access  Private/Teacher/Admin
const createLecture = async (req, res) => {
  try {
    const lecture = await Lecture.create({
      ...req.body,
      teacher: req.user.id,
    });
    res.status(201).json({ success: true, data: lecture });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Get all lectures
// @route   GET /api/lectures
// @access  Private
const getLectures = async (req, res) => {
  try {
    const lectures = await Lecture.find().populate("teacher", "name email");
    res.status(200).json({ success: true, data: lectures });
  } catch (error) {
    res.status(500).json({ success: false, error: "Server Error" });
  }
};

// @desc    Get single lecture
// @route   GET /api/lectures/:id
// @access  Private
const getLecture = async (req, res) => {
  try {
    const lecture = await Lecture.findById(req.params.id).populate(
      "teacher",
      "name email"
    );
    if (!lecture) {
      return res
        .status(404)
        .json({ success: false, error: "Lecture not found" });
    }
    res.status(200).json({ success: true, data: lecture });
  } catch (error) {
    res.status(500).json({ success: false, error: "Server Error" });
  }
};

// @desc    Get lectures by teacher
// @route   GET /api/lectures/teacher/:teacherId
// @access  Private
const getTeacherLectures = async (req, res) => {
  try {
    const lectures = await Lecture.find({ teacher: req.params.teacherId });
    res.status(200).json({ success: true, data: lectures });
  } catch (error) {
    res.status(500).json({ success: false, error: "Server Error" });
  }
};

// @desc    Update lecture notes
// @route   PUT /api/lectures/:id/notes
// @access  Private/Teacher
const updateLectureNotes = async (req, res) => {
  try {
    const lecture = await Lecture.findByIdAndUpdate(
      req.params.id,
      { notes: req.body.notes },
      { new: true }
    );
    if (!lecture) {
      return res
        .status(404)
        .json({ success: false, error: "Lecture not found" });
    }
    res.status(200).json({ success: true, data: lecture });
  } catch (error) {
    res.status(500).json({ success: false, error: "Server Error" });
  }
};

module.exports = {
  createLecture,
  getLectures,
  getLecture,
  getTeacherLectures,
  updateLectureNotes,
};

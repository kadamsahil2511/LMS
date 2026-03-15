const Announcement = require("../models/Announcement");

// @desc    Create announcement
// @route   POST /api/announcements
// @access  Private/Admin/Teacher
const createAnnouncement = async (req, res) => {
  try {
    const announcement = await Announcement.create({
      ...req.body,
      createdBy: req.user.id,
    });
    res.status(201).json({ success: true, data: announcement });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Get announcements
// @route   GET /api/announcements
// @access  Private
const getAnnouncements = async (req, res) => {
  try {
    const query = {
      $or: [
        { target: "all" },
        { target: req.user.role === "teacher" ? "teachers" : "students" },
      ],
    };
    const announcements = await Announcement.find(query).sort("-createdAt");
    res.status(200).json({ success: true, data: announcements });
  } catch (error) {
    res.status(500).json({ success: false, error: "Server Error" });
  }
};

module.exports = { createAnnouncement, getAnnouncements };

const Mark = require("../models/Mark");
const Attendance = require("../models/Attendance");
const { sendEmail } = require("./emailService");
const User = require("../models/User");

/**
 * Get student performance analytics
 * @param {string} studentId
 */
const getPerformanceAnalytics = async (studentId) => {
  try {
    // 1. Attendance %
    const attendanceRecords = await Attendance.find({ student: studentId });
    const totalLectures = attendanceRecords.length;
    const attendedLectures = attendanceRecords.filter(
      (r) => r.status === "present"
    ).length;
    const attendancePercentage =
      totalLectures > 0 ? (attendedLectures / totalLectures) * 100 : 0;

    // 2. Average Marks
    const marks = await Mark.find({ student: studentId });
    const averageMarks =
      marks.length > 0
        ? marks.reduce((sum, m) => sum + m.marksObtained, 0) / marks.length
        : 0;

    // 3. Risk Assessment
    let riskLevel = "LOW";
    if (attendancePercentage < 60 || averageMarks < 50) {
      riskLevel = "HIGH";
    } else if (attendancePercentage < 75 || averageMarks < 65) {
      riskLevel = "MEDIUM";
    }

    // 4. Strong/Weak Subjects
    const subjects = {};
    marks.forEach((m) => {
      if (!subjects[m.subject]) {
        subjects[m.subject] = { total: 0, count: 0 };
      }
      subjects[m.subject].total += m.marksObtained;
      subjects[m.subject].count += 1;
    });

    const subjectAvergaes = Object.keys(subjects).map((subj) => ({
      subject: subj,
      average: subjects[subj].total / subjects[subj].count,
    }));

    subjectAvergaes.sort((a, b) => b.average - a.average);

    const strongSubjects = subjectAvergaes
      .filter((s) => s.average >= 75)
      .map((s) => s.subject);
    const weakSubjects = subjectAvergaes
      .filter((s) => s.average < 50)
      .map((s) => s.subject);

    return {
      attendancePercentage: attendancePercentage.toFixed(2),
      averageMarks: averageMarks.toFixed(2),
      riskLevel,
      strongSubjects,
      weakSubjects,
    };
  } catch (error) {
    console.error("Performance Analytics Error:", error);
    throw error;
  }
};

/**
 * Trigger alerts if performance is low
 * @param {string} studentId
 */
const triggerPerformanceAlert = async (studentId) => {
  try {
    const student = await User.findById(studentId);
    if (!student) return;

    const stats = await getPerformanceAnalytics(studentId);

    if (stats.attendancePercentage < 60 || stats.averageMarks < 50) {
      const subject = "Academic Performance Alert";
      const text = `Dear ${student.name}, your attendance (${stats.attendancePercentage}%) or average marks (${stats.averageMarks}) has dropped below acceptable levels. Please contact your teacher or improve participation.`;
      const html = `<p>Dear ${student.name},</p><p>Your attendance (<b>${stats.attendancePercentage}%</b>) or academic performance (<b>${stats.averageMarks}</b>) has dropped below acceptable levels.</p><p>Please contact your teacher or improve participation.</p>`;

      await sendEmail(student.email, subject, text, html);
    }
  } catch (error) {
    console.error("Alert Trigger Error:", error);
  }
};

module.exports = {
  getPerformanceAnalytics,
  triggerPerformanceAlert,
};

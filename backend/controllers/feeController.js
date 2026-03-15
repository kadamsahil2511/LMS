const Fee = require("../models/Fee");

// @desc    Create fee record
// @route   POST /api/fees
// @access  Private/Admin
const createFeeRecord = async (req, res) => {
  try {
    const fee = await Fee.create(req.body);
    res.status(201).json({ success: true, data: fee });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Get student fees
// @route   GET /api/fees/student/:studentId
// @access  Private
const getStudentFees = async (req, res) => {
  try {
    const fees = await Fee.find({ student: req.params.studentId });
    res.status(200).json({ success: true, data: fees });
  } catch (error) {
    res.status(500).json({ success: false, error: "Server Error" });
  }
};

// @desc    Update payment status
// @route   PUT /api/fees/:id/pay
// @access  Private/Admin
const updatePaymentStatus = async (req, res) => {
  try {
    const fee = await Fee.findByIdAndUpdate(
      req.params.id,
      {
        status: "paid",
        paymentDate: Date.now(),
        transactionId: req.body.transactionId,
      },
      { new: true }
    );
    res.status(200).json({ success: true, data: fee });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

module.exports = { createFeeRecord, getStudentFees, updatePaymentStatus };

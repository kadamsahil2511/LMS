const express = require("express");
const {
  createFeeRecord,
  getStudentFees,
  updatePaymentStatus,
} = require("../controllers/feeController");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);

router.post("/", authorize("admin"), createFeeRecord);
router.get("/student/:studentId", getStudentFees);
router.put("/:id/pay", authorize("admin"), updatePaymentStatus);

module.exports = router;

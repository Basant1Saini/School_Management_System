const express = require('express');
const {
  markAttendance,
  getStudentAttendance,
  getClassAttendance
} = require('../controllers/attendanceController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.post('/', protect, authorize('teacher', 'admin'), markAttendance);
router.get('/student/:id', protect, getStudentAttendance);
router.get('/class/:id', protect, authorize('teacher', 'admin'), getClassAttendance);

module.exports = router;

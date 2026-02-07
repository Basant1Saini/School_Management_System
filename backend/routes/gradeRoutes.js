const express = require('express');
const {
  addGrade,
  getStudentGrades,
  updateGrade
} = require('../controllers/gradeController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.post('/', protect, authorize('teacher', 'admin'), addGrade);
router.get('/student/:id', protect, getStudentGrades);
router.put('/:id', protect, authorize('teacher', 'admin'), updateGrade);

module.exports = router;

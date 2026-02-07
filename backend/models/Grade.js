const mongoose = require('mongoose');

const gradeSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true
  },
  subject: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Subject',
    required: true
  },
  assessmentType: {
    type: String,
    enum: ['assignment', 'quiz', 'test', 'midterm', 'final', 'practical'],
    required: true
  },
  marks: {
    obtained: {
      type: Number,
      required: true
    },
    total: {
      type: Number,
      required: true
    }
  },
  grade: String,
  percentage: Number,
  remarks: String,
  enteredBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Teacher'
  },
  academicYear: String,
  term: String
}, {
  timestamps: true
});

module.exports = mongoose.model('Grade', gradeSchema);

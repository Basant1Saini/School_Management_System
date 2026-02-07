const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  enrollmentNumber: {
    type: String,
    required: true,
    unique: true
  },
  personalInfo: {
    dateOfBirth: Date,
    gender: {
      type: String,
      enum: ['male', 'female', 'other']
    },
    bloodGroup: String,
    phone: String,
    address: {
      street: String,
      city: String,
      state: String,
      pincode: String
    }
  },
  guardianInfo: {
    name: String,
    relationship: String,
    phone: String,
    email: String
  },
  academicInfo: {
    class: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Class'
    },
    section: String,
    rollNumber: String,
    admissionDate: Date,
    academicYear: String
  },
  medicalInfo: {
    conditions: [String],
    allergies: [String],
    specialNeeds: String
  },
  documents: [{
    type: String,
    url: String
  }]
}, {
  timestamps: true
});

module.exports = mongoose.model('Student', studentSchema);

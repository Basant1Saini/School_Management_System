const mongoose = require('mongoose');

const teacherSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  employeeId: {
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
    phone: String,
    address: {
      street: String,
      city: String,
      state: String,
      pincode: String
    }
  },
  professionalInfo: {
    joiningDate: Date,
    employmentType: {
      type: String,
      enum: ['full-time', 'part-time', 'contract']
    },
    department: String,
    designation: String,
    qualifications: [{
      degree: String,
      institution: String,
      year: Number
    }],
    experience: [{
      organization: String,
      position: String,
      duration: String
    }],
    specializations: [String]
  },
  assignedSubjects: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Subject'
  }],
  assignedClasses: [{
    class: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Class'
    },
    section: String,
    isClassTeacher: Boolean
  }]
}, {
  timestamps: true
});

module.exports = mongoose.model('Teacher', teacherSchema);

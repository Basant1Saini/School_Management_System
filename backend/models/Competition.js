const mongoose = require('mongoose');

const competitionSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['quiz', 'debate', 'science-fair', 'art', 'music', 'dance', 'drama', 'other'],
    required: true
  },
  description: String,
  date: Date,
  venue: String,
  registrations: [{
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student'
    },
    registrationDate: Date,
    status: {
      type: String,
      enum: ['registered', 'confirmed', 'participated'],
      default: 'registered'
    }
  }],
  judges: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Teacher'
  }],
  results: [{
    position: Number,
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student'
    },
    score: Number,
    award: String
  }],
  coordinator: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Teacher'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Competition', competitionSchema);

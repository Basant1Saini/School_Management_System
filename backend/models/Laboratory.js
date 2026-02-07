const mongoose = require('mongoose');

const laboratorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['science', 'computer', 'language', 'other'],
    required: true
  },
  capacity: Number,
  equipment: [{
    name: String,
    quantity: Number,
    condition: {
      type: String,
      enum: ['good', 'fair', 'needs-repair']
    }
  }],
  schedule: [{
    class: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Class'
    },
    subject: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Subject'
    },
    teacher: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Teacher'
    },
    dayOfWeek: String,
    startTime: String,
    endTime: String
  }],
  labAssistant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Laboratory', laboratorySchema);

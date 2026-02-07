const mongoose = require('mongoose');

const tournamentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['sports', 'academic', 'cultural'],
    required: true
  },
  category: String,
  startDate: Date,
  endDate: Date,
  venue: String,
  participants: [{
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student'
    },
    team: String,
    position: String
  }],
  matches: [{
    round: String,
    team1: String,
    team2: String,
    score1: Number,
    score2: Number,
    winner: String,
    date: Date
  }],
  results: [{
    position: Number,
    participant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student'
    },
    team: String,
    award: String
  }],
  organizer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Teacher'
  },
  status: {
    type: String,
    enum: ['upcoming', 'ongoing', 'completed'],
    default: 'upcoming'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Tournament', tournamentSchema);

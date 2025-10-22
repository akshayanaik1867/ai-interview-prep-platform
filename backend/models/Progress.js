import mongoose from 'mongoose';

const progressSchema = new mongoose.Schema({
  sessionId: {
    type: String,
    required: true,
    unique: true
  },
  aptitudeStats: {
    totalAttempted: { type: Number, default: 0 },
    totalCorrect: { type: Number, default: 0 },
    categoryWise: {
      type: Map,
      of: {
        attempted: Number,
        correct: Number
      }
    }
  },
  programmingStats: {
    totalAttempted: { type: Number, default: 0 },
    totalSolved: { type: Number, default: 0 },
    categoryWise: {
      type: Map,
      of: {
        attempted: Number,
        solved: Number
      }
    }
  },
  interviewStats: {
    totalInterviews: { type: Number, default: 0 },
    averageScore: { type: Number, default: 0 },
    interviewHistory: [{
      date: Date,
      type: String,
      score: Number,
      feedback: String
    }]
  },
  lastActive: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

export default mongoose.model('Progress', progressSchema);

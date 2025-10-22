import mongoose from 'mongoose';

const aptitudeQuestionSchema = new mongoose.Schema({
  category: {
    type: String,
    required: true,
    enum: ['Logical Reasoning', 'Quantitative Aptitude', 'Verbal Ability', 'Data Interpretation', 'General Knowledge']
  },
  difficulty: {
    type: String,
    required: true,
    enum: ['Easy', 'Medium', 'Hard']
  },
  question: {
    type: String,
    required: true
  },
  options: [{
    type: String,
    required: true
  }],
  correctAnswer: {
    type: Number,
    required: true
  },
  explanation: {
    type: String,
    required: true
  },
  tags: [String],
  timeLimit: {
    type: Number,
    default: 60 // seconds
  }
}, {
  timestamps: true
});

export default mongoose.model('AptitudeQuestion', aptitudeQuestionSchema);

import mongoose from 'mongoose';

const TestCaseSchema = new mongoose.Schema(
  {
    args: { type: [mongoose.Schema.Types.Mixed], default: [] },
    expected: { type: mongoose.Schema.Types.Mixed, required: true },
    hidden: { type: Boolean, default: false },
  },
  { _id: false }
);

const QuestionSchema = new mongoose.Schema(
  {
    type: { type: String, enum: ['aptitude', 'programming'], required: true },
    title: { type: String, required: true },
    description: { type: String, default: '' },
    difficulty: { type: String, enum: ['easy', 'medium', 'hard'], default: 'easy' },
    tags: { type: [String], default: [] },

    // For aptitude (MCQ)
    options: { type: [String], default: undefined },
    correctAnswerIndex: { type: Number },
    explanation: { type: String },

    // For programming
    starterCode: { type: String },
    functionSignature: { type: String, default: 'function solution() {\n  // implement here\n}\n' },
    testCases: { type: [TestCaseSchema], default: undefined },
  },
  { timestamps: true }
);

export const Question = mongoose.models.Question || mongoose.model('Question', QuestionSchema);

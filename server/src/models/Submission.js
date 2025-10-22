import mongoose from 'mongoose';

const ResultSchema = new mongoose.Schema(
  {
    passed: { type: Boolean, required: true },
    received: { type: mongoose.Schema.Types.Mixed },
    expected: { type: mongoose.Schema.Types.Mixed },
    error: { type: String },
  },
  { _id: false }
);

const SubmissionSchema = new mongoose.Schema(
  {
    questionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Question' },
    type: { type: String, enum: ['aptitude', 'programming'], required: true },
    userLabel: { type: String, default: 'guest' },
    code: { type: String },
    selectedOptionIndex: { type: Number },
    language: { type: String, default: 'javascript' },
    score: { type: Number, default: 0 },
    total: { type: Number, default: 0 },
    results: { type: [ResultSchema], default: [] },
    passed: { type: Boolean },
  },
  { timestamps: true }
);

export const Submission = mongoose.models.Submission || mongoose.model('Submission', SubmissionSchema);

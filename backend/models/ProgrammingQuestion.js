import mongoose from 'mongoose';

const programmingQuestionSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  difficulty: {
    type: String,
    required: true,
    enum: ['Easy', 'Medium', 'Hard']
  },
  description: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true,
    enum: ['Arrays', 'Strings', 'Dynamic Programming', 'Trees', 'Graphs', 'Sorting', 'Searching', 'Recursion', 'Greedy', 'Backtracking']
  },
  inputFormat: {
    type: String,
    required: true
  },
  outputFormat: {
    type: String,
    required: true
  },
  constraints: {
    type: String,
    required: true
  },
  examples: [{
    input: String,
    output: String,
    explanation: String
  }],
  testCases: [{
    input: String,
    output: String,
    isHidden: Boolean
  }],
  hints: [String],
  starterCode: {
    javascript: String,
    python: String,
    java: String,
    cpp: String
  },
  tags: [String]
}, {
  timestamps: true
});

export default mongoose.model('ProgrammingQuestion', programmingQuestionSchema);

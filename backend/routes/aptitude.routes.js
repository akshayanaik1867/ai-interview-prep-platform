import express from 'express';
import AptitudeQuestion from '../models/AptitudeQuestion.js';

const router = express.Router();

// Sample aptitude questions (fallback if DB is empty)
const sampleQuestions = [
  {
    category: 'Logical Reasoning',
    difficulty: 'Easy',
    question: 'If all Bloops are Razzies and all Razzies are Lazzies, are all Bloops definitely Lazzies?',
    options: ['Yes', 'No', 'Cannot be determined', 'Sometimes'],
    correctAnswer: 0,
    explanation: 'This is a basic syllogism. If A→B and B→C, then A→C. Therefore, all Bloops are Lazzies.',
    tags: ['syllogism', 'logic'],
    timeLimit: 60
  },
  {
    category: 'Quantitative Aptitude',
    difficulty: 'Medium',
    question: 'A train 125 meters long passes a man running at 5 km/hr in the opposite direction in 10 seconds. What is the speed of the train?',
    options: ['40 km/hr', '45 km/hr', '50 km/hr', '55 km/hr'],
    correctAnswer: 0,
    explanation: 'Relative speed = 125/10 = 12.5 m/s = 45 km/hr. Train speed = 45 - 5 = 40 km/hr.',
    tags: ['speed', 'distance', 'time'],
    timeLimit: 90
  },
  {
    category: 'Verbal Ability',
    difficulty: 'Easy',
    question: 'Choose the correct synonym for "CANDID":',
    options: ['Frank', 'Deceptive', 'Reserved', 'Mysterious'],
    correctAnswer: 0,
    explanation: 'Candid means open, honest, and straightforward. Frank has the same meaning.',
    tags: ['synonyms', 'vocabulary'],
    timeLimit: 45
  },
  {
    category: 'Data Interpretation',
    difficulty: 'Medium',
    question: 'A pie chart shows: 30% Sales, 25% Marketing, 20% R&D, 15% Admin, 10% Others. If total budget is $500,000, what is the R&D budget?',
    options: ['$75,000', '$100,000', '$125,000', '$150,000'],
    correctAnswer: 1,
    explanation: '20% of $500,000 = 0.20 × $500,000 = $100,000',
    tags: ['percentage', 'pie chart'],
    timeLimit: 75
  },
  {
    category: 'Logical Reasoning',
    difficulty: 'Hard',
    question: 'In a certain code, COMPUTER is written as RFUVQSPC. How is MACHINE written in that code?',
    options: ['ZBDIJOF', 'NBDIJOF', 'OCDJHOF', 'NBDJIHF'],
    correctAnswer: 1,
    explanation: 'Each letter is replaced by the next letter in the alphabet. M→N, A→B, C→D, H→I, I→J, N→O, E→F',
    tags: ['coding-decoding', 'patterns'],
    timeLimit: 120
  },
  {
    category: 'Quantitative Aptitude',
    difficulty: 'Easy',
    question: 'What is 15% of 200?',
    options: ['25', '30', '35', '40'],
    correctAnswer: 1,
    explanation: '15% of 200 = (15/100) × 200 = 30',
    tags: ['percentage', 'basic math'],
    timeLimit: 30
  },
  {
    category: 'Verbal Ability',
    difficulty: 'Medium',
    question: 'Identify the grammatically correct sentence:',
    options: [
      'Neither of the boys are present',
      'Neither of the boys is present',
      'Neither of the boy are present',
      'Neither of the boy is present'
    ],
    correctAnswer: 1,
    explanation: '"Neither" is singular and takes a singular verb "is". "Of the boys" is a prepositional phrase.',
    tags: ['grammar', 'subject-verb agreement'],
    timeLimit: 60
  },
  {
    category: 'Logical Reasoning',
    difficulty: 'Medium',
    question: 'What comes next in the series: 2, 6, 12, 20, 30, ?',
    options: ['40', '42', '44', '48'],
    correctAnswer: 1,
    explanation: 'Differences: 4, 6, 8, 10, 12. The next number is 30 + 12 = 42.',
    tags: ['number series', 'patterns'],
    timeLimit: 90
  }
];

// Get random questions
router.get('/random', async (req, res) => {
  try {
    const { count = 5, category, difficulty } = req.query;
    
    let query = {};
    if (category) query.category = category;
    if (difficulty) query.difficulty = difficulty;

    let questions = await AptitudeQuestion.find(query).lean();
    
    // Use sample questions if DB is empty
    if (questions.length === 0) {
      questions = sampleQuestions.filter(q => {
        if (category && q.category !== category) return false;
        if (difficulty && q.difficulty !== difficulty) return false;
        return true;
      });
    }

    // Shuffle and limit
    const shuffled = questions.sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, parseInt(count));

    res.json(selected);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all categories
router.get('/categories', async (req, res) => {
  try {
    const categories = ['Logical Reasoning', 'Quantitative Aptitude', 'Verbal Ability', 'Data Interpretation', 'General Knowledge'];
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Submit answer and get feedback
router.post('/submit', async (req, res) => {
  try {
    const { questionId, userAnswer, timeTaken } = req.body;
    
    // For sample questions, find by question text
    const question = sampleQuestions.find((q, idx) => idx.toString() === questionId || q.question === questionId);
    
    if (!question) {
      return res.status(404).json({ error: 'Question not found' });
    }

    const isCorrect = question.correctAnswer === parseInt(userAnswer);
    
    res.json({
      isCorrect,
      correctAnswer: question.correctAnswer,
      explanation: question.explanation,
      timeTaken
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get statistics
router.get('/stats', async (req, res) => {
  try {
    const stats = {
      totalQuestions: sampleQuestions.length,
      byCategory: {},
      byDifficulty: {}
    };

    sampleQuestions.forEach(q => {
      stats.byCategory[q.category] = (stats.byCategory[q.category] || 0) + 1;
      stats.byDifficulty[q.difficulty] = (stats.byDifficulty[q.difficulty] || 0) + 1;
    });

    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;

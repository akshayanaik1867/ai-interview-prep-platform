import { Router } from 'express';
import mongoose from 'mongoose';
import { Question } from '../models/Question.js';
import { Submission } from '../models/Submission.js';
import { memoryStore } from '../services/store.js';
import { runUserCode } from '../services/runner.js';

const router = Router();

function dbConnected() {
  return mongoose.connection?.readyState === 1;
}

router.post('/mcq', async (req, res) => {
  const { questionId, selectedOptionIndex, userLabel = 'guest' } = req.body;
  try {
    let question;
    if (dbConnected()) question = await Question.findById(questionId).exec();
    if (!question) question = memoryStore.getQuestion(questionId);
    if (!question || question.type !== 'aptitude') return res.status(400).json({ error: 'Invalid question' });

    const correct = Number(selectedOptionIndex) === Number(question.correctAnswerIndex);
    const payload = {
      questionId: question._id,
      type: 'aptitude',
      userLabel,
      selectedOptionIndex,
      score: correct ? 1 : 0,
      total: 1,
      passed: correct,
      results: [{ passed: correct }],
    };

    const created = dbConnected() ? await Submission.create(payload) : memoryStore.addSubmission(payload);
    return res.json({ submission: created, correct, explanation: question.explanation });
  } catch (err) {
    return res.status(500).json({ error: String(err?.message || err) });
  }
});

router.post('/run', async (req, res) => {
  const { questionId, code, userLabel = 'guest' } = req.body;
  try {
    let question;
    if (dbConnected()) question = await Question.findById(questionId).exec();
    if (!question) question = memoryStore.getQuestion(questionId);
    if (!question || question.type !== 'programming') return res.status(400).json({ error: 'Invalid question' });

    const { results, passed, error } = runUserCode({ code, testCases: question.testCases || [], timeoutMs: 1000 });
    const payload = {
      questionId: question._id,
      type: 'programming',
      userLabel,
      code,
      score: results.filter((r) => r.passed).length,
      total: (question.testCases || []).length,
      passed,
      results,
    };
    if (error) payload.error = error;

    const created = dbConnected() ? await Submission.create(payload) : memoryStore.addSubmission(payload);
    return res.json({ submission: created });
  } catch (err) {
    return res.status(500).json({ error: String(err?.message || err) });
  }
});

export default router;

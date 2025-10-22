import { Router } from 'express';
import { ai } from '../services/aiProvider.js';
import mongoose from 'mongoose';
import { Question } from '../models/Question.js';

const router = Router();

router.post('/explain', async (req, res) => {
  const { text, questionId } = req.body;
  try {
    let prompt = text || '';
    if (questionId) {
      const q = mongoose.connection?.readyState === 1 ? await Question.findById(questionId).exec() : null;
      if (q) prompt = `${q.title}\n${q.description || ''}`;
    }
    const resp = await ai.explain(prompt);
    res.json({ text: resp.text });
  } catch (err) {
    res.status(500).json({ error: String(err?.message || err) });
  }
});

router.post('/feedback', async (req, res) => {
  const { code, answer, context } = req.body;
  try {
    const prompt = `Please review the following submission and provide concise, actionable feedback.\n\nContext: ${context || 'General'}\n\nSubmission:\n${code || answer || ''}`;
    const resp = await ai.feedback(prompt);
    res.json({ text: resp.text });
  } catch (err) {
    res.status(500).json({ error: String(err?.message || err) });
  }
});

export default router;

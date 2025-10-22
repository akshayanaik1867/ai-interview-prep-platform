import { Router } from 'express';
import { interviewManager } from '../services/interviewManager.js';

const router = Router();

router.post('/start', (req, res) => {
  const { role = 'SDE', difficulty = 'easy' } = req.body || {};
  const state = interviewManager.start({ role, difficulty });
  res.json({ sessionId: state.id, first: state.currentQuestion?.title, history: state.history });
});

router.post('/answer', async (req, res) => {
  const { sessionId, answer } = req.body || {};
  if (!sessionId || !answer) return res.status(400).json({ error: 'sessionId and answer are required' });
  try {
    const out = await interviewManager.answer(sessionId, answer);
    res.json(out);
  } catch (err) {
    res.status(500).json({ error: String(err?.message || err) });
  }
});

router.post('/end', (req, res) => {
  const { sessionId } = req.body || {};
  if (!sessionId) return res.status(400).json({ error: 'sessionId required' });
  const out = interviewManager.end(sessionId);
  res.json(out);
});

export default router;

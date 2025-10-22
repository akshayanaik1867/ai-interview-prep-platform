import { Router } from 'express';
import mongoose from 'mongoose';
import { Question } from '../models/Question.js';
import { memoryStore } from '../services/store.js';

const router = Router();

function dbConnected() {
  return mongoose.connection?.readyState === 1;
}

router.get('/', async (req, res) => {
  const { type, difficulty, tag, limit } = req.query;
  const filter = {};
  if (type) filter.type = type;
  if (difficulty) filter.difficulty = difficulty;
  if (tag) filter.tags = { $in: [tag] };

  try {
    if (dbConnected()) {
      const q = Question.find(filter).sort({ createdAt: -1 });
      if (limit) q.limit(Number(limit));
      const items = await q.exec();
      return res.json({ items });
    }
    let items = memoryStore.listQuestions(filter);
    if (limit) items = items.slice(0, Number(limit));
    return res.json({ items });
  } catch (err) {
    return res.status(500).json({ error: String(err?.message || err) });
  }
});

router.get('/random', async (req, res) => {
  const { type, difficulty } = req.query;
  try {
    if (dbConnected()) {
      const match = {};
      if (type) match.type = type;
      if (difficulty) match.difficulty = difficulty;
      const [item] = await Question.aggregate([
        { $match: match },
        { $sample: { size: 1 } },
      ]).exec();
      if (!item) return res.status(404).json({ error: 'No questions found' });
      return res.json({ item });
    }
    const items = memoryStore.listQuestions({ type, difficulty }).filter(Boolean);
    if (items.length === 0) return res.status(404).json({ error: 'No questions found' });
    const item = items[Math.floor(Math.random() * items.length)];
    return res.json({ item });
  } catch (err) {
    return res.status(500).json({ error: String(err?.message || err) });
  }
});

router.get('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    if (dbConnected()) {
      const item = await Question.findById(id).exec();
      if (!item) return res.status(404).json({ error: 'Not found' });
      return res.json({ item });
    }
    const item = memoryStore.getQuestion(id);
    if (!item) return res.status(404).json({ error: 'Not found' });
    return res.json({ item });
  } catch (err) {
    return res.status(500).json({ error: String(err?.message || err) });
  }
});

// Admin-like insert (no auth per requirements, use cautiously)
router.post('/', async (req, res) => {
  const data = req.body;
  try {
    if (dbConnected()) {
      const created = await Question.create(data);
      return res.status(201).json({ item: created });
    }
    const created = memoryStore.upsertQuestion(data);
    return res.status(201).json({ item: created });
  } catch (err) {
    return res.status(500).json({ error: String(err?.message || err) });
  }
});

export default router;

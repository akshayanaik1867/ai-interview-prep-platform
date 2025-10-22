import { Router } from 'express';
import health from './health.js';
import questions from './questions.js';
import submissions from './submissions.js';
import ai from './ai.js';
import interview from './interview.js';

const api = Router();

api.use('/health', health);
api.use('/questions', questions);
api.use('/submissions', submissions);
api.use('/ai', ai);
api.use('/ai/interview', interview);

export default api;

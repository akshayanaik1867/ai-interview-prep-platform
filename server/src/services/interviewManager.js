import { v4 as uuidv4 } from 'uuid';
import { memoryStore } from './store.js';
import { ai } from './aiProvider.js';

class InterviewManager {
  constructor() {
    this.sessions = new Map();
  }

  start({ role = 'SDE', difficulty = 'easy' }) {
    const id = uuidv4();
    const state = {
      id,
      role,
      difficulty,
      createdAt: Date.now(),
      score: 0,
      asked: 0,
      ended: false,
      history: [],
    };
    const question = this.pickQuestion(difficulty);
    state.currentQuestion = question;
    state.history.push({ from: 'system', text: `Interview started for ${role} (${difficulty}).` });
    state.history.push({ from: 'interviewer', text: question.title });
    this.sessions.set(id, state);
    return state;
  }

  pickQuestion(difficulty) {
    const pool = memoryStore
      .listQuestions({ type: 'aptitude' })
      .concat(memoryStore.listQuestions({ type: 'programming' }))
      .filter((q) => (difficulty ? q.difficulty === difficulty : true));
    if (pool.length === 0) {
      return {
        _id: 'stub',
        type: 'aptitude',
        title: 'Explain the difference between time and space complexity with an example.',
      };
    }
    return pool[Math.floor(Math.random() * pool.length)];
  }

  async answer(sessionId, answerText) {
    const state = this.sessions.get(sessionId);
    if (!state || state.ended) throw new Error('Session not found or ended');
    state.history.push({ from: 'candidate', text: answerText });
    const feedback = await ai.interviewer(
      `Question: ${state.currentQuestion?.title}\nCandidate Answer: ${answerText}\nEvaluate briefly and ask a follow-up or provide the next question.`
    );
    const feedbackText = feedback.text || 'Thanks.';
    state.history.push({ from: 'interviewer', text: feedbackText });
    state.asked += 1;

    // After every 2 questions, end
    if (state.asked >= 2) {
      state.ended = true;
      state.history.push({ from: 'system', text: 'Interview ended. Great job!' });
      return { ended: true, feedback: feedbackText };
    }

    // Else set next question
    const next = this.pickQuestion(state.difficulty);
    state.currentQuestion = next;
    state.history.push({ from: 'interviewer', text: next.title });
    return { ended: false, feedback: feedbackText, nextQuestion: next.title };
  }

  end(sessionId) {
    const state = this.sessions.get(sessionId);
    if (!state) return { ok: true };
    state.ended = true;
    this.sessions.delete(sessionId);
    return { ok: true };
  }
}

export const interviewManager = new InterviewManager();

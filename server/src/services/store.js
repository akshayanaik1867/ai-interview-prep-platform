import { v4 as uuidv4 } from 'uuid';

// Simple in-memory store used when MongoDB is not connected
export class MemoryStore {
  constructor() {
    this.questions = [];
    this.submissions = [];
  }

  upsertQuestion(question) {
    if (!question._id) question._id = uuidv4();
    const idx = this.questions.findIndex((q) => String(q._id) === String(question._id));
    if (idx >= 0) this.questions[idx] = question;
    else this.questions.push(question);
    return question;
  }

  listQuestions(filter = {}) {
    return this.questions.filter((q) => {
      return Object.entries(filter).every(([k, v]) => (v ? q[k] === v : true));
    });
  }

  getQuestion(id) {
    return this.questions.find((q) => String(q._id) === String(id));
  }

  addSubmission(sub) {
    const saved = { _id: uuidv4(), ...sub, createdAt: new Date(), updatedAt: new Date() };
    this.submissions.push(saved);
    return saved;
  }
}

export const memoryStore = new MemoryStore();

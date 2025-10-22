import OpenAI from 'openai';
import { config } from '../config/env.js';

function stubResponse(kind, input) {
  const trimmed = typeof input === 'string' ? input.slice(0, 200) : '';
  switch (kind) {
    case 'explain':
      return `Explanation (stub): break the problem into steps, identify inputs/outputs, solve a simpler version first. Prompt: ${trimmed}`;
    case 'feedback':
      return `Feedback (stub): check edge cases, time complexity, and readability. Prompt: ${trimmed}`;
    case 'interview':
      return `Interviewer (stub): Thanks for your answer. Could you also discuss complexity and potential trade-offs?`;
    default:
      return 'Stub AI response.';
  }
}

export class AIProvider {
  constructor() {
    this.enabled = !!config.openaiApiKey && config.enableAIFeatures;
    if (this.enabled) {
      this.client = new OpenAI({ apiKey: config.openaiApiKey });
    }
  }

  async complete({ system, user, temperature = 0.3 }) {
    if (!this.enabled) return { text: stubResponse('generic', user) };
    const resp = await this.client.chat.completions.create({
      model: 'gpt-4o-mini',
      temperature,
      messages: [
        system ? { role: 'system', content: system } : null,
        { role: 'user', content: user },
      ].filter(Boolean),
    });
    return { text: resp.choices?.[0]?.message?.content || '' };
  }

  async explain(prompt) {
    if (!this.enabled) return { text: stubResponse('explain', prompt) };
    return this.complete({
      system: 'You are a concise tutor for algorithms, data structures, and aptitude. Prefer bullet points and short steps.',
      user: prompt,
      temperature: 0.2,
    });
  }

  async feedback(prompt) {
    if (!this.enabled) return { text: stubResponse('feedback', prompt) };
    return this.complete({
      system: 'You are a senior reviewer. Give actionable, kind feedback. Include complexity and edge cases.',
      user: prompt,
      temperature: 0.2,
    });
  }

  async interviewer(prompt) {
    if (!this.enabled) return { text: stubResponse('interview', prompt) };
    return this.complete({
      system: 'You are a strict but fair technical interviewer. Ask one question at a time and evaluate succinctly.',
      user: prompt,
      temperature: 0.7,
    });
  }
}

export const ai = new AIProvider();

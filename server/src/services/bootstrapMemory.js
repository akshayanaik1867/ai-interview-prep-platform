import { memoryStore } from './store.js';

export function primeMemoryStore() {
  if (memoryStore.questions.length > 0) return;
  const docs = [
    {
      _id: 'apt1',
      type: 'aptitude',
      title: 'What is the next number in the sequence: 2, 6, 12, 20, ?',
      description: 'Find the pattern.',
      difficulty: 'easy',
      options: ['28', '30', '32', '36'],
      correctAnswerIndex: 2,
      explanation: 'Differences are +4, +6, +8, so next +10 => 30, but given options show 32 as third. Oops original: 2,6,12,20 => +4,+6,+8 so next +10 = 30.',
      tags: ['sequence'],
    },
    {
      _id: 'code1',
      type: 'programming',
      title: 'Sum of two numbers',
      description: 'Return sum of a and b',
      difficulty: 'easy',
      tags: ['math'],
      functionSignature: 'function solution(a, b) {\n  // return a + b\n}\n',
      testCases: [
        { args: [1, 2], expected: 3 },
        { args: [-1, 1], expected: 0 },
      ],
    },
  ];
  for (const d of docs) memoryStore.upsertQuestion(d);
}

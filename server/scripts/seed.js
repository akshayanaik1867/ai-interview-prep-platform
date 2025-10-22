import mongoose from 'mongoose';
import { Question } from '../src/models/Question.js';
import dotenv from 'dotenv';

dotenv.config();

async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.log('No MONGODB_URI provided, skipping DB seed.');
    process.exit(0);
  }
  await mongoose.connect(uri);

  const existing = await Question.countDocuments();
  if (existing > 0) {
    console.log('Questions already exist, skipping.');
    await mongoose.disconnect();
    process.exit(0);
  }

  const docs = [
    {
      type: 'aptitude',
      title: 'If train A travels at 60 km/h and train B at 80 km/h, how long to cover 280 km together if moving towards each other?',
      description: 'Speed and distance basics',
      difficulty: 'easy',
      options: ['1 hr', '1.75 hr', '2 hr', '3.5 hr'],
      correctAnswerIndex: 2,
      explanation: 'Relative speed = 140 km/h. Time = 280/140 = 2 hours.',
      tags: ['speed', 'distance'],
    },
    {
      type: 'programming',
      title: 'Two Sum',
      description: 'Given nums and target, return indices i,j such that nums[i]+nums[j]=target',
      difficulty: 'easy',
      tags: ['array', 'hashmap'],
      starterCode: 'function solution(nums, target) {\n  // return [i, j]\n}\n',
      testCases: [
        { args: [[2,7,11,15], 9], expected: [0,1] },
        { args: [[3,2,4], 6], expected: [1,2] },
        { args: [[3,3], 6], expected: [0,1] },
      ],
    },
    {
      type: 'programming',
      title: 'Reverse String',
      description: 'Return the reverse of the input string',
      difficulty: 'easy',
      tags: ['string'],
      starterCode: 'function solution(s) {\n  // return reversed string\n}\n',
      testCases: [
        { args: ['hello'], expected: 'olleh' },
        { args: ['aba'], expected: 'aba' },
      ],
    },
  ];

  await Question.insertMany(docs);
  console.log('Seeded', docs.length, 'questions');
  await mongoose.disconnect();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

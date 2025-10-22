import express from 'express';
import ProgrammingQuestion from '../models/ProgrammingQuestion.js';

const router = express.Router();

// Sample programming questions
const sampleProblems = [
  {
    id: '1',
    title: 'Two Sum',
    difficulty: 'Easy',
    description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume that each input would have exactly one solution, and you may not use the same element twice.',
    category: 'Arrays',
    inputFormat: 'nums: array of integers, target: integer',
    outputFormat: 'array of two indices',
    constraints: '2 <= nums.length <= 10^4, -10^9 <= nums[i] <= 10^9, -10^9 <= target <= 10^9',
    examples: [
      {
        input: 'nums = [2,7,11,15], target = 9',
        output: '[0,1]',
        explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].'
      },
      {
        input: 'nums = [3,2,4], target = 6',
        output: '[1,2]',
        explanation: 'nums[1] + nums[2] == 6'
      }
    ],
    testCases: [
      { input: '[2,7,11,15], 9', output: '[0,1]', isHidden: false },
      { input: '[3,2,4], 6', output: '[1,2]', isHidden: false },
      { input: '[3,3], 6', output: '[0,1]', isHidden: true }
    ],
    hints: [
      'Use a hash map to store elements you\'ve seen',
      'For each element, check if target - element exists in the hash map'
    ],
    starterCode: {
      javascript: 'function twoSum(nums, target) {\n  // Write your code here\n  \n}',
      python: 'def two_sum(nums, target):\n    # Write your code here\n    pass',
      java: 'public int[] twoSum(int[] nums, int target) {\n    // Write your code here\n    \n}',
      cpp: 'vector<int> twoSum(vector<int>& nums, int target) {\n    // Write your code here\n    \n}'
    },
    tags: ['hash-map', 'array']
  },
  {
    id: '2',
    title: 'Reverse String',
    difficulty: 'Easy',
    description: 'Write a function that reverses a string. The input string is given as an array of characters.',
    category: 'Strings',
    inputFormat: 's: array of characters',
    outputFormat: 'reversed array of characters (in-place)',
    constraints: '1 <= s.length <= 10^5',
    examples: [
      {
        input: 's = ["h","e","l","l","o"]',
        output: '["o","l","l","e","h"]',
        explanation: 'Reverse the array in-place'
      }
    ],
    testCases: [
      { input: '["h","e","l","l","o"]', output: '["o","l","l","e","h"]', isHidden: false },
      { input: '["H","a","n","n","a","h"]', output: '["h","a","n","n","a","H"]', isHidden: true }
    ],
    hints: [
      'Use two pointers: one at the start and one at the end',
      'Swap characters and move pointers towards center'
    ],
    starterCode: {
      javascript: 'function reverseString(s) {\n  // Write your code here\n  \n}',
      python: 'def reverse_string(s):\n    # Write your code here\n    pass',
      java: 'public void reverseString(char[] s) {\n    // Write your code here\n    \n}',
      cpp: 'void reverseString(vector<char>& s) {\n    // Write your code here\n    \n}'
    },
    tags: ['two-pointers', 'string']
  },
  {
    id: '3',
    title: 'Maximum Subarray',
    difficulty: 'Medium',
    description: 'Given an integer array nums, find the contiguous subarray (containing at least one number) which has the largest sum and return its sum.',
    category: 'Dynamic Programming',
    inputFormat: 'nums: array of integers',
    outputFormat: 'integer (maximum sum)',
    constraints: '1 <= nums.length <= 10^5, -10^4 <= nums[i] <= 10^4',
    examples: [
      {
        input: 'nums = [-2,1,-3,4,-1,2,1,-5,4]',
        output: '6',
        explanation: '[4,-1,2,1] has the largest sum = 6'
      },
      {
        input: 'nums = [1]',
        output: '1',
        explanation: 'Single element'
      }
    ],
    testCases: [
      { input: '[-2,1,-3,4,-1,2,1,-5,4]', output: '6', isHidden: false },
      { input: '[1]', output: '1', isHidden: false },
      { input: '[5,4,-1,7,8]', output: '23', isHidden: true }
    ],
    hints: [
      'Try Kadane\'s algorithm',
      'Keep track of current sum and maximum sum seen so far'
    ],
    starterCode: {
      javascript: 'function maxSubArray(nums) {\n  // Write your code here\n  \n}',
      python: 'def max_sub_array(nums):\n    # Write your code here\n    pass',
      java: 'public int maxSubArray(int[] nums) {\n    // Write your code here\n    \n}',
      cpp: 'int maxSubArray(vector<int>& nums) {\n    // Write your code here\n    \n}'
    },
    tags: ['kadane', 'dynamic-programming']
  },
  {
    id: '4',
    title: 'Valid Parentheses',
    difficulty: 'Easy',
    description: 'Given a string s containing just the characters \'(\', \')\', \'{\', \'}\', \'[\' and \']\', determine if the input string is valid. An input string is valid if: Open brackets must be closed by the same type of brackets. Open brackets must be closed in the correct order.',
    category: 'Strings',
    inputFormat: 's: string of parentheses',
    outputFormat: 'boolean',
    constraints: '1 <= s.length <= 10^4',
    examples: [
      {
        input: 's = "()"',
        output: 'true',
        explanation: 'Valid parentheses'
      },
      {
        input: 's = "()[]{}"',
        output: 'true',
        explanation: 'All brackets are properly closed'
      },
      {
        input: 's = "(]"',
        output: 'false',
        explanation: 'Mismatched brackets'
      }
    ],
    testCases: [
      { input: '"()"', output: 'true', isHidden: false },
      { input: '"()[]{}"', output: 'true', isHidden: false },
      { input: '"(]"', output: 'false', isHidden: false },
      { input: '"{[]}"', output: 'true', isHidden: true }
    ],
    hints: [
      'Use a stack data structure',
      'Push opening brackets, pop and match for closing brackets'
    ],
    starterCode: {
      javascript: 'function isValid(s) {\n  // Write your code here\n  \n}',
      python: 'def is_valid(s):\n    # Write your code here\n    pass',
      java: 'public boolean isValid(String s) {\n    // Write your code here\n    \n}',
      cpp: 'bool isValid(string s) {\n    // Write your code here\n    \n}'
    },
    tags: ['stack', 'string']
  },
  {
    id: '5',
    title: 'Binary Search',
    difficulty: 'Easy',
    description: 'Given a sorted array of integers nums and an integer target, write a function to search target in nums. If target exists, return its index. Otherwise, return -1.',
    category: 'Searching',
    inputFormat: 'nums: sorted array of integers, target: integer',
    outputFormat: 'integer (index or -1)',
    constraints: '1 <= nums.length <= 10^4, -10^4 < nums[i], target < 10^4',
    examples: [
      {
        input: 'nums = [-1,0,3,5,9,12], target = 9',
        output: '4',
        explanation: '9 exists in nums and its index is 4'
      },
      {
        input: 'nums = [-1,0,3,5,9,12], target = 2',
        output: '-1',
        explanation: '2 does not exist in nums so return -1'
      }
    ],
    testCases: [
      { input: '[-1,0,3,5,9,12], 9', output: '4', isHidden: false },
      { input: '[-1,0,3,5,9,12], 2', output: '-1', isHidden: false },
      { input: '[5], 5', output: '0', isHidden: true }
    ],
    hints: [
      'Use binary search algorithm',
      'Divide the search space in half at each step'
    ],
    starterCode: {
      javascript: 'function search(nums, target) {\n  // Write your code here\n  \n}',
      python: 'def search(nums, target):\n    # Write your code here\n    pass',
      java: 'public int search(int[] nums, int target) {\n    // Write your code here\n    \n}',
      cpp: 'int search(vector<int>& nums, int target) {\n    // Write your code here\n    \n}'
    },
    tags: ['binary-search', 'divide-and-conquer']
  }
];

// Get all problems
router.get('/', async (req, res) => {
  try {
    const { difficulty, category } = req.query;
    
    let problems = await ProgrammingQuestion.find().lean();
    
    if (problems.length === 0) {
      problems = sampleProblems;
    }

    if (difficulty) {
      problems = problems.filter(p => p.difficulty === difficulty);
    }
    if (category) {
      problems = problems.filter(p => p.category === category);
    }

    res.json(problems);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single problem by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const problem = sampleProblems.find(p => p.id === id);
    
    if (!problem) {
      return res.status(404).json({ error: 'Problem not found' });
    }

    res.json(problem);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Submit solution
router.post('/submit', async (req, res) => {
  try {
    const { problemId, code, language } = req.body;
    
    // Simple validation (in production, you'd use a code execution sandbox)
    const problem = sampleProblems.find(p => p.id === problemId);
    
    if (!problem) {
      return res.status(404).json({ error: 'Problem not found' });
    }

    // Mock test results (in production, you'd actually run the code)
    const mockResults = {
      passed: Math.random() > 0.3, // 70% pass rate for demo
      totalTests: problem.testCases.length,
      passedTests: Math.floor(Math.random() * problem.testCases.length),
      executionTime: Math.floor(Math.random() * 100) + 'ms',
      memoryUsed: Math.floor(Math.random() * 20) + 'MB',
      testResults: problem.testCases.map((tc, idx) => ({
        testCase: idx + 1,
        passed: Math.random() > 0.3,
        input: tc.input,
        expectedOutput: tc.output,
        actualOutput: tc.output, // Mock
        isHidden: tc.isHidden
      }))
    };

    res.json(mockResults);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get categories
router.get('/meta/categories', async (req, res) => {
  try {
    const categories = ['Arrays', 'Strings', 'Dynamic Programming', 'Trees', 'Graphs', 'Sorting', 'Searching', 'Recursion', 'Greedy', 'Backtracking'];
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;

import express from 'express';
import OpenAI from 'openai';

const router = express.Router();

// Initialize OpenAI (will be null if API key not provided)
let openai = null;
try {
  if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'your_openai_api_key_here') {
    openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }
} catch (error) {
  console.log('OpenAI not initialized:', error.message);
}

// Interview sessions storage (in-memory for demo)
const interviewSessions = new Map();

// Interview types and their configurations
const interviewTypes = {
  technical: {
    name: 'Technical Interview',
    description: 'Software engineering technical interview covering data structures, algorithms, and problem-solving',
    systemPrompt: 'You are an experienced technical interviewer at a top tech company. Conduct a professional technical interview. Ask about data structures, algorithms, system design, and coding problems. Be encouraging but thorough. Ask follow-up questions based on the candidate\'s responses.'
  },
  behavioral: {
    name: 'Behavioral Interview',
    description: 'Assess soft skills, past experiences, and cultural fit',
    systemPrompt: 'You are an HR interviewer conducting a behavioral interview. Ask questions about past experiences, teamwork, conflict resolution, and career goals. Use the STAR method (Situation, Task, Action, Result) to evaluate responses. Be friendly and professional.'
  },
  hr: {
    name: 'HR Round',
    description: 'General HR interview covering background, expectations, and company fit',
    systemPrompt: 'You are an HR professional conducting an initial screening interview. Ask about the candidate\'s background, career aspirations, salary expectations, and availability. Be welcoming and informative about the company culture.'
  },
  coding: {
    name: 'Coding Interview',
    description: 'Live coding session with real-time problem solving',
    systemPrompt: 'You are a senior software engineer conducting a coding interview. Present coding problems, ask the candidate to think aloud, provide hints when needed, and evaluate their problem-solving approach. Focus on code quality, optimization, and edge cases.'
  }
};

// Start a new interview session
router.post('/start', async (req, res) => {
  try {
    const { type, difficulty } = req.body;
    
    if (!interviewTypes[type]) {
      return res.status(400).json({ error: 'Invalid interview type' });
    }

    const sessionId = Date.now().toString() + Math.random().toString(36).substring(7);
    
    const session = {
      id: sessionId,
      type,
      difficulty: difficulty || 'medium',
      startTime: new Date(),
      messages: [],
      currentQuestion: 0,
      totalQuestions: 5,
      score: 0
    };

    interviewSessions.set(sessionId, session);

    // Generate first question
    let firstQuestion;
    if (openai) {
      try {
        const completion = await openai.chat.completions.create({
          model: "gpt-3.5-turbo",
          messages: [
            { role: "system", content: interviewTypes[type].systemPrompt },
            { role: "user", content: "Start the interview with an opening question." }
          ],
          max_tokens: 300,
          temperature: 0.7
        });
        firstQuestion = completion.choices[0].message.content;
      } catch (error) {
        console.log('OpenAI API error:', error.message);
        firstQuestion = getDefaultQuestion(type, 0);
      }
    } else {
      firstQuestion = getDefaultQuestion(type, 0);
    }

    session.messages.push({
      role: 'interviewer',
      content: firstQuestion,
      timestamp: new Date()
    });

    res.json({
      sessionId,
      type: interviewTypes[type].name,
      question: firstQuestion,
      questionNumber: 1,
      totalQuestions: session.totalQuestions
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Submit answer and get next question
router.post('/answer', async (req, res) => {
  try {
    const { sessionId, answer } = req.body;
    
    const session = interviewSessions.get(sessionId);
    if (!session) {
      return res.status(404).json({ error: 'Session not found' });
    }

    // Save user's answer
    session.messages.push({
      role: 'candidate',
      content: answer,
      timestamp: new Date()
    });

    session.currentQuestion++;

    // Check if interview is complete
    if (session.currentQuestion >= session.totalQuestions) {
      const feedback = await generateFeedback(session);
      return res.json({
        completed: true,
        feedback
      });
    }

    // Generate next question based on conversation
    let nextQuestion;
    if (openai) {
      try {
        const messages = [
          { role: "system", content: interviewTypes[session.type].systemPrompt },
          ...session.messages.map(m => ({
            role: m.role === 'interviewer' ? 'assistant' : 'user',
            content: m.content
          })),
          { role: "user", content: "Based on my answer, ask the next interview question." }
        ];

        const completion = await openai.chat.completions.create({
          model: "gpt-3.5-turbo",
          messages,
          max_tokens: 300,
          temperature: 0.7
        });
        nextQuestion = completion.choices[0].message.content;
      } catch (error) {
        console.log('OpenAI API error:', error.message);
        nextQuestion = getDefaultQuestion(session.type, session.currentQuestion);
      }
    } else {
      nextQuestion = getDefaultQuestion(session.type, session.currentQuestion);
    }

    session.messages.push({
      role: 'interviewer',
      content: nextQuestion,
      timestamp: new Date()
    });

    res.json({
      completed: false,
      question: nextQuestion,
      questionNumber: session.currentQuestion + 1,
      totalQuestions: session.totalQuestions
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get interview types
router.get('/types', (req, res) => {
  res.json(
    Object.entries(interviewTypes).map(([key, value]) => ({
      id: key,
      name: value.name,
      description: value.description
    }))
  );
});

// Get session details
router.get('/session/:sessionId', (req, res) => {
  try {
    const { sessionId } = req.params;
    const session = interviewSessions.get(sessionId);
    
    if (!session) {
      return res.status(404).json({ error: 'Session not found' });
    }

    res.json(session);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Helper function to generate default questions
function getDefaultQuestion(type, questionNumber) {
  const defaultQuestions = {
    technical: [
      "Let's start with an easy warm-up question. Can you explain the difference between a stack and a queue?",
      "Great! Now, can you describe a scenario where you would use a hash map over an array?",
      "Interesting. Let's talk about time complexity. What is the time complexity of binary search and why?",
      "Now for a problem: How would you find the middle element of a linked list in one pass?",
      "Final question: Can you explain the concept of dynamic programming with an example?"
    ],
    behavioral: [
      "Tell me about yourself and what motivated you to pursue a career in technology.",
      "Describe a challenging project you worked on. What was your role and what was the outcome?",
      "Tell me about a time when you had a conflict with a team member. How did you resolve it?",
      "Can you share an example of when you had to learn a new technology quickly?",
      "Where do you see yourself in 5 years?"
    ],
    hr: [
      "Welcome! Could you tell me a bit about your educational background and work experience?",
      "What interests you most about this role and our company?",
      "What are your salary expectations?",
      "What are your greatest strengths and weaknesses?",
      "When would you be able to start if offered this position?"
    ],
    coding: [
      "Let's start with a coding problem. Write a function to reverse a string.",
      "Good! Now, can you write a function to check if a number is prime?",
      "Great work. Now, implement a function to find the factorial of a number using recursion.",
      "Excellent. Can you write a function to remove duplicates from an array?",
      "Final problem: Implement a function to check if two strings are anagrams."
    ]
  };

  return defaultQuestions[type][questionNumber] || "Thank you for your response. Do you have any questions for me?";
}

// Generate feedback for completed interview
async function generateFeedback(session) {
  const duration = (new Date() - session.startTime) / 1000 / 60; // minutes
  
  let detailedFeedback = '';
  if (openai) {
    try {
      const completion = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are an experienced interviewer providing constructive feedback. Analyze the interview conversation and provide detailed feedback on strengths, areas for improvement, and an overall score out of 10."
          },
          {
            role: "user",
            content: `Interview Type: ${session.type}\n\nConversation:\n${session.messages.map(m => `${m.role}: ${m.content}`).join('\n\n')}\n\nProvide detailed feedback.`
          }
        ],
        max_tokens: 500,
        temperature: 0.7
      });
      detailedFeedback = completion.choices[0].message.content;
    } catch (error) {
      console.log('OpenAI API error:', error.message);
    }
  }

  if (!detailedFeedback) {
    detailedFeedback = `Thank you for completing the ${interviewTypes[session.type].name}!\n\nStrengths:\n- You completed all questions\n- Good communication throughout the interview\n\nAreas for Improvement:\n- Consider providing more detailed examples\n- Think aloud to show your problem-solving process\n\nOverall Score: 7/10\n\nKeep practicing and you'll do great!`;
  }

  return {
    type: interviewTypes[session.type].name,
    duration: Math.round(duration),
    questionsAnswered: session.currentQuestion,
    detailedFeedback,
    completedAt: new Date()
  };
}

export default router;

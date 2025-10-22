import { useState, useEffect } from 'react';
import axios from 'axios';
import { FaClock, FaCheckCircle, FaTimesCircle, FaRedo } from 'react-icons/fa';
import './AptitudeTest.css';

const AptitudeTest = ({ sessionId }) => {
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(true);
  const [timeLeft, setTimeLeft] = useState(60);
  const [category, setCategory] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const [testStarted, setTestStarted] = useState(false);

  const categories = ['All', 'Logical Reasoning', 'Quantitative Aptitude', 'Verbal Ability', 'Data Interpretation'];
  const difficulties = ['All', 'Easy', 'Medium', 'Hard'];

  useEffect(() => {
    if (testStarted && questions.length > 0) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleNext();
            return questions[currentQuestion + 1]?.timeLimit || 60;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [testStarted, currentQuestion, questions]);

  const loadQuestions = async () => {
    try {
      setLoading(true);
      const params = {
        count: 5,
        ...(category && category !== 'All' && { category }),
        ...(difficulty && difficulty !== 'All' && { difficulty })
      };
      const response = await axios.get('/api/aptitude/random', { params });
      setQuestions(response.data);
      setAnswers(new Array(response.data.length).fill(null));
      setTimeLeft(response.data[0]?.timeLimit || 60);
      setLoading(false);
    } catch (error) {
      console.error('Error loading questions:', error);
      setLoading(false);
    }
  };

  const startTest = () => {
    loadQuestions();
    setTestStarted(true);
    setShowResult(false);
    setCurrentQuestion(0);
  };

  const handleAnswerSelect = (index) => {
    setSelectedAnswer(index);
  };

  const handleNext = () => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = selectedAnswer;
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(newAnswers[currentQuestion + 1]);
      setTimeLeft(questions[currentQuestion + 1]?.timeLimit || 60);
    } else {
      submitTest(newAnswers);
    }
  };

  const submitTest = async (finalAnswers) => {
    try {
      const results = await Promise.all(
        questions.map(async (q, idx) => {
          const response = await axios.post('/api/aptitude/submit', {
            questionId: q._id || q.question,
            userAnswer: finalAnswers[idx],
          });
          
          // Update progress
          if (sessionId) {
            await axios.post('/api/progress/update', {
              sessionId,
              type: 'aptitude',
              data: {
                category: q.category,
                isCorrect: response.data.isCorrect
              }
            });
          }
          
          return response.data;
        })
      );

      setShowResult(true);
      setAnswers(results);
    } catch (error) {
      console.error('Error submitting test:', error);
    }
  };

  const calculateScore = () => {
    if (!showResult) return 0;
    return answers.filter(a => a.isCorrect).length;
  };

  if (!testStarted) {
    return (
      <div className="container">
        <div className="test-setup">
          <h1 className="page-title">Aptitude Test</h1>
          <p className="page-description">
            Choose your preferences and start practicing aptitude questions
          </p>

          <div className="setup-card card">
            <div className="form-group">
              <label>Category</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                {categories.map(cat => (
                  <option key={cat} value={cat === 'All' ? '' : cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Difficulty</label>
              <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
                {difficulties.map(diff => (
                  <option key={diff} value={diff === 'All' ? '' : diff}>{diff}</option>
                ))}
              </select>
            </div>

            <button className="btn btn-primary btn-lg" onClick={startTest}>
              Start Test (5 Questions)
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="container flex-center" style={{ minHeight: '400px' }}>
        <div className="spinner"></div>
      </div>
    );
  }

  if (showResult) {
    const score = calculateScore();
    const percentage = (score / questions.length) * 100;

    return (
      <div className="container">
        <div className="result-container">
          <div className="result-card card">
            <h2 className="result-title">Test Completed! 🎉</h2>
            
            <div className="score-display">
              <div className="score-circle">
                <div className="score-value">{percentage.toFixed(0)}%</div>
                <div className="score-label">{score} / {questions.length}</div>
              </div>
            </div>

            <div className="result-details">
              {questions.map((q, idx) => (
                <div key={idx} className="result-item">
                  <div className="result-header">
                    <span className="question-number">Q{idx + 1}</span>
                    {answers[idx]?.isCorrect ? (
                      <FaCheckCircle className="icon-success" />
                    ) : (
                      <FaTimesCircle className="icon-danger" />
                    )}
                  </div>
                  <p className="question-text">{q.question}</p>
                  <div className="answer-info">
                    <p>
                      <strong>Your answer:</strong> {q.options[answers[idx]?.userAnswer || 0]}
                    </p>
                    {!answers[idx]?.isCorrect && (
                      <p>
                        <strong>Correct answer:</strong> {q.options[q.correctAnswer]}
                      </p>
                    )}
                    <p className="explanation">
                      <strong>Explanation:</strong> {q.explanation}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <button className="btn btn-primary" onClick={() => {
              setTestStarted(false);
              setShowResult(false);
              setCurrentQuestion(0);
              setSelectedAnswer(null);
            }}>
              <FaRedo />
              Take Another Test
            </button>
          </div>
        </div>
      </div>
    );
  }

  const question = questions[currentQuestion];

  return (
    <div className="container">
      <div className="test-container">
        <div className="test-header">
          <div className="test-progress">
            <span>Question {currentQuestion + 1} of {questions.length}</span>
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              ></div>
            </div>
          </div>
          
          <div className="test-info">
            <div className="badge badge-primary">{question.category}</div>
            <div className={`badge badge-${question.difficulty.toLowerCase()}`}>
              {question.difficulty}
            </div>
            <div className="timer">
              <FaClock />
              <span>{Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}</span>
            </div>
          </div>
        </div>

        <div className="question-card card">
          <h2 className="question-text">{question.question}</h2>
          
          <div className="options-container">
            {question.options.map((option, index) => (
              <button
                key={index}
                className={`option-btn ${selectedAnswer === index ? 'selected' : ''}`}
                onClick={() => handleAnswerSelect(index)}
              >
                <span className="option-letter">{String.fromCharCode(65 + index)}</span>
                <span className="option-text">{option}</span>
              </button>
            ))}
          </div>

          <div className="test-actions">
            <button
              className="btn btn-primary"
              onClick={handleNext}
              disabled={selectedAnswer === null}
            >
              {currentQuestion < questions.length - 1 ? 'Next Question' : 'Submit Test'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AptitudeTest;

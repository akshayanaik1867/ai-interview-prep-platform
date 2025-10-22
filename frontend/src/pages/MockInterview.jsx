import { useState, useEffect } from 'react';
import axios from 'axios';
import { FaUserTie, FaPlay, FaCheckCircle, FaMicrophone } from 'react-icons/fa';
import './MockInterview.css';

const MockInterview = ({ sessionId }) => {
  const [interviewTypes, setInterviewTypes] = useState([]);
  const [selectedType, setSelectedType] = useState('');
  const [sessionActive, setSessionActive] = useState(false);
  const [currentSession, setCurrentSession] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    loadInterviewTypes();
  }, []);

  const loadInterviewTypes = async () => {
    try {
      const response = await axios.get('/api/interview/types');
      setInterviewTypes(response.data);
      if (response.data.length > 0) {
        setSelectedType(response.data[0].id);
      }
    } catch (error) {
      console.error('Error loading interview types:', error);
    }
  };

  const startInterview = async () => {
    try {
      setLoading(true);
      const response = await axios.post('/api/interview/start', {
        type: selectedType,
        difficulty: 'medium'
      });

      setCurrentSession(response.data);
      setCurrentQuestion(response.data.question);
      setSessionActive(true);
      setAnswer('');
      setLoading(false);
    } catch (error) {
      console.error('Error starting interview:', error);
      setLoading(false);
    }
  };

  const submitAnswer = async () => {
    if (!answer.trim()) {
      alert('Please provide an answer before submitting');
      return;
    }

    try {
      setLoading(true);
      const response = await axios.post('/api/interview/answer', {
        sessionId: currentSession.sessionId,
        answer: answer
      });

      if (response.data.completed) {
        setFeedback(response.data.feedback);
        setSessionActive(false);

        // Update progress
        if (sessionId) {
          await axios.post('/api/progress/update', {
            sessionId,
            type: 'interview',
            data: {
              interviewType: selectedType,
              score: 7, // Mock score
              feedback: response.data.feedback.detailedFeedback
            }
          });
        }
      } else {
        setCurrentQuestion(response.data.question);
        setAnswer('');
      }

      setLoading(false);
    } catch (error) {
      console.error('Error submitting answer:', error);
      setLoading(false);
    }
  };

  const resetInterview = () => {
    setSessionActive(false);
    setCurrentSession(null);
    setCurrentQuestion('');
    setAnswer('');
    setFeedback(null);
  };

  if (feedback) {
    return (
      <div className="container">
        <div className="interview-feedback">
          <div className="feedback-card card">
            <div className="feedback-header">
              <FaCheckCircle className="success-icon" />
              <h2>Interview Completed!</h2>
            </div>

            <div className="feedback-content">
              <div className="feedback-summary">
                <div className="feedback-item">
                  <span className="label">Interview Type:</span>
                  <span className="value">{feedback.type}</span>
                </div>
                <div className="feedback-item">
                  <span className="label">Duration:</span>
                  <span className="value">{feedback.duration} minutes</span>
                </div>
                <div className="feedback-item">
                  <span className="label">Questions Answered:</span>
                  <span className="value">{feedback.questionsAnswered}</span>
                </div>
              </div>

              <div className="detailed-feedback">
                <h3>Detailed Feedback</h3>
                <div className="feedback-text">
                  {feedback.detailedFeedback.split('\n').map((line, idx) => (
                    <p key={idx}>{line}</p>
                  ))}
                </div>
              </div>

              <button className="btn btn-primary btn-lg" onClick={resetInterview}>
                <FaPlay />
                Take Another Interview
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!sessionActive) {
    return (
      <div className="container">
        <div className="interview-setup">
          <div className="interview-header">
            <h1 className="page-title">
              <FaUserTie />
              AI Mock Interview
            </h1>
            <p className="page-description">
              Practice your interview skills with AI-powered mock interviews
            </p>
          </div>

          <div className="interview-types-grid">
            {interviewTypes.map((type) => (
              <div
                key={type.id}
                className={`interview-type-card card ${selectedType === type.id ? 'selected' : ''}`}
                onClick={() => setSelectedType(type.id)}
              >
                <h3>{type.name}</h3>
                <p>{type.description}</p>
                {selectedType === type.id && (
                  <div className="selected-indicator">
                    <FaCheckCircle />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="interview-info card">
            <h3>What to Expect</h3>
            <ul>
              <li>You'll be asked 5 interview questions</li>
              <li>Take your time to think and answer thoroughly</li>
              <li>The AI will adapt questions based on your responses</li>
              <li>You'll receive detailed feedback at the end</li>
            </ul>
          </div>

          <div className="start-interview-section">
            <button 
              className="btn btn-primary btn-lg"
              onClick={startInterview}
              disabled={loading}
            >
              {loading ? (
                <>
                  <div className="spinner" style={{ width: '20px', height: '20px' }}></div>
                  Starting...
                </>
              ) : (
                <>
                  <FaPlay />
                  Start Interview
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="interview-active">
        <div className="interview-progress-bar">
          <div className="progress-info">
            <span>Question {currentSession?.questionNumber} of {currentSession?.totalQuestions}</span>
          </div>
          <div className="progress-bar">
            <div 
              className="progress-fill"
              style={{ 
                width: `${(currentSession?.questionNumber / currentSession?.totalQuestions) * 100}%` 
              }}
            ></div>
          </div>
        </div>

        <div className="interview-question-card card">
          <div className="question-header">
            <FaUserTie className="interviewer-icon" />
            <span>Interviewer</span>
          </div>

          <div className="question-content">
            <p>{currentQuestion}</p>
          </div>
        </div>

        <div className="answer-section card">
          <div className="answer-header">
            <FaMicrophone />
            <span>Your Answer</span>
          </div>

          <textarea
            className="answer-input"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Type your answer here... Be clear and concise. Think about the STAR method for behavioral questions."
            rows={8}
          />

          <div className="answer-actions">
            <button 
              className="btn btn-secondary"
              onClick={resetInterview}
            >
              End Interview
            </button>
            <button 
              className="btn btn-primary"
              onClick={submitAnswer}
              disabled={loading || !answer.trim()}
            >
              {loading ? (
                <>
                  <div className="spinner" style={{ width: '20px', height: '20px' }}></div>
                  Processing...
                </>
              ) : (
                'Submit Answer'
              )}
            </button>
          </div>
        </div>

        <div className="interview-tips card">
          <h4>💡 Tips</h4>
          <ul>
            <li>Take a moment to think before answering</li>
            <li>Be specific and provide examples</li>
            <li>Keep your answers concise but complete</li>
            <li>Show enthusiasm and confidence</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default MockInterview;

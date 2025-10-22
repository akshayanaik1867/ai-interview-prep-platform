import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { FaArrowLeft, FaPlay, FaCheckCircle, FaTimesCircle, FaLightbulb } from 'react-icons/fa';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import './ProblemDetail.css';

const ProblemDetail = ({ sessionId }) => {
  const { id } = useParams();
  const [problem, setProblem] = useState(null);
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [showHints, setShowHints] = useState(false);

  const languages = [
    { value: 'javascript', label: 'JavaScript' },
    { value: 'python', label: 'Python' },
    { value: 'java', label: 'Java' },
    { value: 'cpp', label: 'C++' }
  ];

  useEffect(() => {
    loadProblem();
  }, [id]);

  useEffect(() => {
    if (problem) {
      setCode(problem.starterCode[language] || '');
    }
  }, [language, problem]);

  const loadProblem = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/api/programming/${id}`);
      setProblem(response.data);
      setCode(response.data.starterCode['javascript'] || '');
      setLoading(false);
    } catch (error) {
      console.error('Error loading problem:', error);
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    try {
      setSubmitting(true);
      const response = await axios.post('/api/programming/submit', {
        problemId: id,
        code,
        language
      });
      
      setResult(response.data);

      // Update progress
      if (sessionId && response.data.passed) {
        await axios.post('/api/progress/update', {
          sessionId,
          type: 'programming',
          data: {
            category: problem.category,
            solved: response.data.passed
          }
        });
      }

      setSubmitting(false);
    } catch (error) {
      console.error('Error submitting code:', error);
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="container flex-center" style={{ minHeight: '400px' }}>
        <div className="spinner"></div>
      </div>
    );
  }

  if (!problem) {
    return (
      <div className="container">
        <div className="error-message card">
          <h2>Problem not found</h2>
          <Link to="/programming" className="btn btn-primary">
            <FaArrowLeft />
            Back to Problems
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="problem-detail">
      <div className="problem-detail-header">
        <div className="container">
          <Link to="/programming" className="back-link">
            <FaArrowLeft />
            Back to Problems
          </Link>
        </div>
      </div>

      <div className="problem-detail-content">
        <div className="problem-description-panel">
          <div className="problem-info">
            <h1 className="problem-detail-title">{problem.title}</h1>
            <div className="problem-meta">
              <span className={`badge badge-${problem.difficulty.toLowerCase()}`}>
                {problem.difficulty}
              </span>
              <span className="badge badge-primary">{problem.category}</span>
            </div>
          </div>

          <div className="problem-section">
            <h3>Description</h3>
            <p>{problem.description}</p>
          </div>

          <div className="problem-section">
            <h3>Examples</h3>
            {problem.examples.map((example, idx) => (
              <div key={idx} className="example-box">
                <div className="example-item">
                  <strong>Input:</strong>
                  <code>{example.input}</code>
                </div>
                <div className="example-item">
                  <strong>Output:</strong>
                  <code>{example.output}</code>
                </div>
                {example.explanation && (
                  <div className="example-item">
                    <strong>Explanation:</strong>
                    <p>{example.explanation}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="problem-section">
            <h3>Constraints</h3>
            <p className="constraints">{problem.constraints}</p>
          </div>

          {problem.hints && problem.hints.length > 0 && (
            <div className="problem-section">
              <button 
                className="hints-toggle btn btn-secondary"
                onClick={() => setShowHints(!showHints)}
              >
                <FaLightbulb />
                {showHints ? 'Hide Hints' : 'Show Hints'}
              </button>
              
              {showHints && (
                <div className="hints-container">
                  {problem.hints.map((hint, idx) => (
                    <div key={idx} className="hint-item">
                      <strong>Hint {idx + 1}:</strong> {hint}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="code-editor-panel">
          <div className="editor-header">
            <select 
              className="language-selector"
              value={language} 
              onChange={(e) => setLanguage(e.target.value)}
            >
              {languages.map(lang => (
                <option key={lang.value} value={lang.value}>
                  {lang.label}
                </option>
              ))}
            </select>

            <button 
              className="btn btn-success"
              onClick={handleSubmit}
              disabled={submitting}
            >
              <FaPlay />
              {submitting ? 'Running...' : 'Run Code'}
            </button>
          </div>

          <div className="code-editor">
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Write your code here..."
              spellCheck={false}
            />
          </div>

          {result && (
            <div className={`result-panel ${result.passed ? 'success' : 'error'}`}>
              <div className="result-header">
                {result.passed ? (
                  <>
                    <FaCheckCircle />
                    <span>All Tests Passed!</span>
                  </>
                ) : (
                  <>
                    <FaTimesCircle />
                    <span>Some Tests Failed</span>
                  </>
                )}
              </div>

              <div className="result-stats">
                <div className="stat">
                  <span>Tests Passed:</span>
                  <strong>{result.passedTests} / {result.totalTests}</strong>
                </div>
                <div className="stat">
                  <span>Execution Time:</span>
                  <strong>{result.executionTime}</strong>
                </div>
                <div className="stat">
                  <span>Memory:</span>
                  <strong>{result.memoryUsed}</strong>
                </div>
              </div>

              <div className="test-results">
                <h4>Test Results:</h4>
                {result.testResults.map((test, idx) => (
                  <div key={idx} className={`test-case ${test.passed ? 'passed' : 'failed'}`}>
                    <div className="test-case-header">
                      {test.passed ? <FaCheckCircle /> : <FaTimesCircle />}
                      <span>Test Case {test.testCase}</span>
                    </div>
                    {!test.isHidden && (
                      <div className="test-case-details">
                        <div><strong>Input:</strong> {test.input}</div>
                        <div><strong>Expected:</strong> {test.expectedOutput}</div>
                        {!test.passed && (
                          <div><strong>Got:</strong> {test.actualOutput}</div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProblemDetail;

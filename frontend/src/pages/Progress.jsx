import { useState, useEffect } from 'react';
import axios from 'axios';
import { FaBrain, FaCode, FaUserTie, FaTrophy, FaChartLine } from 'react-icons/fa';
import './Progress.css';

const Progress = ({ sessionId }) => {
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (sessionId) {
      loadProgress();
    }
  }, [sessionId]);

  const loadProgress = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/api/progress/${sessionId}`);
      setProgress(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error loading progress:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container flex-center" style={{ minHeight: '400px' }}>
        <div className="spinner"></div>
      </div>
    );
  }

  if (!progress || !sessionId) {
    return (
      <div className="container">
        <div className="no-progress card">
          <FaChartLine size={64} />
          <h2>No Progress Yet</h2>
          <p>Start practicing to track your progress!</p>
        </div>
      </div>
    );
  }

  const aptitudeAccuracy = progress.aptitudeStats.totalAttempted > 0
    ? Math.round((progress.aptitudeStats.totalCorrect / progress.aptitudeStats.totalAttempted) * 100)
    : 0;

  const programmingSuccess = progress.programmingStats.totalAttempted > 0
    ? Math.round((progress.programmingStats.totalSolved / progress.programmingStats.totalAttempted) * 100)
    : 0;

  return (
    <div className="container">
      <div className="progress-page">
        <div className="progress-header">
          <h1 className="page-title">
            <FaChartLine />
            Your Progress
          </h1>
          <p className="page-description">
            Track your learning journey and achievements
          </p>
        </div>

        <div className="overview-cards">
          <div className="overview-card card fade-in">
            <div className="card-icon" style={{ background: 'rgba(99, 102, 241, 0.2)' }}>
              <FaBrain style={{ color: 'var(--primary-color)' }} />
            </div>
            <div className="card-content">
              <h3>Aptitude</h3>
              <div className="stat-large">{progress.aptitudeStats.totalAttempted}</div>
              <div className="stat-label">Questions Attempted</div>
              <div className="accuracy-bar">
                <div className="accuracy-label">Accuracy: {aptitudeAccuracy}%</div>
                <div className="progress-bar">
                  <div 
                    className="progress-fill"
                    style={{ width: `${aptitudeAccuracy}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          <div className="overview-card card fade-in" style={{ animationDelay: '0.1s' }}>
            <div className="card-icon" style={{ background: 'rgba(236, 72, 153, 0.2)' }}>
              <FaCode style={{ color: 'var(--secondary-color)' }} />
            </div>
            <div className="card-content">
              <h3>Programming</h3>
              <div className="stat-large">{progress.programmingStats.totalAttempted}</div>
              <div className="stat-label">Problems Attempted</div>
              <div className="accuracy-bar">
                <div className="accuracy-label">Solved: {programmingSuccess}%</div>
                <div className="progress-bar">
                  <div 
                    className="progress-fill"
                    style={{ 
                      width: `${programmingSuccess}%`,
                      background: 'var(--secondary-color)'
                    }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          <div className="overview-card card fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="card-icon" style={{ background: 'rgba(16, 185, 129, 0.2)' }}>
              <FaUserTie style={{ color: 'var(--success-color)' }} />
            </div>
            <div className="card-content">
              <h3>Interviews</h3>
              <div className="stat-large">{progress.interviewStats.totalInterviews}</div>
              <div className="stat-label">Mock Interviews</div>
              {progress.interviewStats.totalInterviews > 0 && (
                <div className="accuracy-bar">
                  <div className="accuracy-label">
                    Avg Score: {progress.interviewStats.averageScore.toFixed(1)}/10
                  </div>
                  <div className="progress-bar">
                    <div 
                      className="progress-fill"
                      style={{ 
                        width: `${(progress.interviewStats.averageScore / 10) * 100}%`,
                        background: 'var(--success-color)'
                      }}
                    ></div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {progress.aptitudeStats.categoryWise && Object.keys(progress.aptitudeStats.categoryWise).length > 0 && (
          <div className="detailed-section card">
            <h2 className="section-title">
              <FaBrain />
              Aptitude by Category
            </h2>
            <div className="category-stats">
              {Object.entries(progress.aptitudeStats.categoryWise).map(([category, stats]) => (
                <div key={category} className="category-item">
                  <div className="category-header">
                    <span className="category-name">{category}</span>
                    <span className="category-score">
                      {stats.correct}/{stats.attempted}
                    </span>
                  </div>
                  <div className="progress-bar">
                    <div 
                      className="progress-fill"
                      style={{ 
                        width: `${(stats.correct / stats.attempted) * 100}%` 
                      }}
                    ></div>
                  </div>
                  <div className="category-percentage">
                    {Math.round((stats.correct / stats.attempted) * 100)}% accuracy
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {progress.programmingStats.categoryWise && Object.keys(progress.programmingStats.categoryWise).length > 0 && (
          <div className="detailed-section card">
            <h2 className="section-title">
              <FaCode />
              Programming by Category
            </h2>
            <div className="category-stats">
              {Object.entries(progress.programmingStats.categoryWise).map(([category, stats]) => (
                <div key={category} className="category-item">
                  <div className="category-header">
                    <span className="category-name">{category}</span>
                    <span className="category-score">
                      {stats.solved}/{stats.attempted}
                    </span>
                  </div>
                  <div className="progress-bar">
                    <div 
                      className="progress-fill"
                      style={{ 
                        width: `${(stats.solved / stats.attempted) * 100}%`,
                        background: 'var(--secondary-color)'
                      }}
                    ></div>
                  </div>
                  <div className="category-percentage">
                    {Math.round((stats.solved / stats.attempted) * 100)}% solved
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {progress.interviewStats.interviewHistory && progress.interviewStats.interviewHistory.length > 0 && (
          <div className="detailed-section card">
            <h2 className="section-title">
              <FaTrophy />
              Interview History
            </h2>
            <div className="interview-history">
              {progress.interviewStats.interviewHistory.slice(-5).reverse().map((interview, idx) => (
                <div key={idx} className="interview-item">
                  <div className="interview-info">
                    <div className="interview-type">{interview.type}</div>
                    <div className="interview-date">
                      {new Date(interview.date).toLocaleDateString()}
                    </div>
                  </div>
                  <div className="interview-score">
                    <div className="score-circle">
                      {interview.score}/10
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="achievements-section card">
          <h2 className="section-title">
            <FaTrophy />
            Keep Going!
          </h2>
          <div className="motivational-message">
            <p>
              You've practiced <strong>{
                progress.aptitudeStats.totalAttempted + 
                progress.programmingStats.totalAttempted +
                progress.interviewStats.totalInterviews
              }</strong> items so far. Keep up the great work! 🎉
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Progress;

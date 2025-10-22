import { Link } from 'react-router-dom';
import { FaBrain, FaCode, FaUserTie, FaRocket, FaTrophy, FaChartLine } from 'react-icons/fa';
import './Home.css';

const Home = () => {
  const features = [
    {
      icon: <FaBrain />,
      title: 'Aptitude Tests',
      description: 'Practice logical reasoning, quantitative aptitude, verbal ability, and data interpretation',
      path: '/aptitude',
      color: '#6366f1'
    },
    {
      icon: <FaCode />,
      title: 'Programming Challenges',
      description: 'Solve coding problems across various categories like arrays, strings, DP, and more',
      path: '/programming',
      color: '#ec4899'
    },
    {
      icon: <FaUserTie />,
      title: 'AI Mock Interviews',
      description: 'Practice technical, behavioral, and HR interviews with AI-powered feedback',
      path: '/interview',
      color: '#10b981'
    }
  ];

  const stats = [
    { icon: <FaBrain />, value: '500+', label: 'Aptitude Questions' },
    { icon: <FaCode />, value: '100+', label: 'Coding Problems' },
    { icon: <FaUserTie />, value: '4', label: 'Interview Types' },
    { icon: <FaTrophy />, value: 'AI', label: 'Powered Feedback' }
  ];

  return (
    <div className="home">
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Master Your <span className="gradient-text">Skills</span>
              <br />
              Ace Your <span className="gradient-text">Interviews</span>
            </h1>
            <p className="hero-description">
              A comprehensive platform to practice aptitude, programming, and mock interviews.
              No login required - start practicing immediately!
            </p>
            <div className="hero-actions">
              <Link to="/aptitude" className="btn btn-primary btn-lg">
                <FaRocket />
                Start Practicing
              </Link>
              <Link to="/progress" className="btn btn-secondary btn-lg">
                <FaChartLine />
                View Progress
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="container">
          <h2 className="section-title">What You Can Practice</h2>
          <div className="features-grid">
            {features.map((feature, index) => (
              <Link
                key={index}
                to={feature.path}
                className="feature-card fade-in"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="feature-icon" style={{ color: feature.color }}>
                  {feature.icon}
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
                <div className="feature-link">
                  Get Started →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Ready to Level Up?</h2>
            <p className="cta-description">
              Join thousands of students improving their skills every day
            </p>
            <Link to="/aptitude" className="btn btn-primary btn-lg">
              Start Your Journey
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FaCode, FaFilter } from 'react-icons/fa';
import './ProgrammingPractice.css';

const ProgrammingPractice = () => {
  const [problems, setProblems] = useState([]);
  const [filteredProblems, setFilteredProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [difficultyFilter, setDifficultyFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const difficulties = ['All', 'Easy', 'Medium', 'Hard'];
  const categories = ['All', 'Arrays', 'Strings', 'Dynamic Programming', 'Trees', 'Graphs', 'Sorting', 'Searching'];

  useEffect(() => {
    loadProblems();
  }, []);

  useEffect(() => {
    filterProblems();
  }, [difficultyFilter, categoryFilter, problems]);

  const loadProblems = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/programming');
      setProblems(response.data);
      setFilteredProblems(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error loading problems:', error);
      setLoading(false);
    }
  };

  const filterProblems = () => {
    let filtered = [...problems];

    if (difficultyFilter !== 'All') {
      filtered = filtered.filter(p => p.difficulty === difficultyFilter);
    }

    if (categoryFilter !== 'All') {
      filtered = filtered.filter(p => p.category === categoryFilter);
    }

    setFilteredProblems(filtered);
  };

  if (loading) {
    return (
      <div className="container flex-center" style={{ minHeight: '400px' }}>
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="programming-header">
        <h1 className="page-title">
          <FaCode />
          Programming Practice
        </h1>
        <p className="page-description">
          Solve coding challenges and improve your problem-solving skills
        </p>
      </div>

      <div className="filters-section card">
        <div className="filters-header">
          <FaFilter />
          <span>Filters</span>
        </div>
        
        <div className="filters-grid">
          <div className="form-group">
            <label>Difficulty</label>
            <select value={difficultyFilter} onChange={(e) => setDifficultyFilter(e.target.value)}>
              {difficulties.map(diff => (
                <option key={diff} value={diff}>{diff}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Category</label>
            <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="results-count">
          Showing {filteredProblems.length} problem{filteredProblems.length !== 1 ? 's' : ''}
        </div>
      </div>

      <div className="problems-grid">
        {filteredProblems.map((problem, index) => (
          <Link
            key={problem.id || index}
            to={`/programming/${problem.id}`}
            className="problem-card card fade-in"
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <div className="problem-header">
              <h3 className="problem-title">{problem.title}</h3>
              <div className={`badge badge-${problem.difficulty.toLowerCase()}`}>
                {problem.difficulty}
              </div>
            </div>

            <p className="problem-description">
              {problem.description.substring(0, 150)}...
            </p>

            <div className="problem-footer">
              <div className="problem-tags">
                <span className="badge badge-primary">{problem.category}</span>
                {problem.tags && problem.tags.slice(0, 2).map((tag, idx) => (
                  <span key={idx} className="tag">{tag}</span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>

      {filteredProblems.length === 0 && (
        <div className="no-results">
          <FaCode size={64} color="var(--text-muted)" />
          <p>No problems found with the selected filters</p>
          <button 
            className="btn btn-primary"
            onClick={() => {
              setDifficultyFilter('All');
              setCategoryFilter('All');
            }}
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default ProgrammingPractice;

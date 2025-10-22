import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import AptitudeTest from './pages/AptitudeTest';
import ProgrammingPractice from './pages/ProgrammingPractice';
import ProblemDetail from './pages/ProblemDetail';
import MockInterview from './pages/MockInterview';
import Progress from './pages/Progress';
import './App.css';

function App() {
  const [sessionId, setSessionId] = useState('');

  useEffect(() => {
    // Generate or retrieve session ID
    let sid = localStorage.getItem('sessionId');
    if (!sid) {
      sid = Date.now().toString() + Math.random().toString(36).substring(7);
      localStorage.setItem('sessionId', sid);
    }
    setSessionId(sid);
  }, []);

  return (
    <Router>
      <div className="app">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/aptitude" element={<AptitudeTest sessionId={sessionId} />} />
            <Route path="/programming" element={<ProgrammingPractice />} />
            <Route path="/programming/:id" element={<ProblemDetail sessionId={sessionId} />} />
            <Route path="/interview" element={<MockInterview sessionId={sessionId} />} />
            <Route path="/progress" element={<Progress sessionId={sessionId} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;

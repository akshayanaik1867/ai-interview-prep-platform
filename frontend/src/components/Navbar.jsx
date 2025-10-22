import { Link, useLocation } from 'react-router-dom';
import { FaBrain, FaCode, FaUserTie, FaChartLine, FaHome } from 'react-icons/fa';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home', icon: <FaHome /> },
    { path: '/aptitude', label: 'Aptitude', icon: <FaBrain /> },
    { path: '/programming', label: 'Programming', icon: <FaCode /> },
    { path: '/interview', label: 'Interview', icon: <FaUserTie /> },
    { path: '/progress', label: 'Progress', icon: <FaChartLine /> },
  ];

  return (
    <nav className="navbar">
      <div className="container navbar-content">
        <Link to="/" className="navbar-brand">
          <FaBrain className="brand-icon" />
          <span>StudentPractice</span>
        </Link>
        
        <ul className="nav-links">
          {navItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

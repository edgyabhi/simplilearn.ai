import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import './Navigation.css';

const Navigation = () => {
  const location = useLocation();

  return (
    <header className="global-header">
      <div className="header-content">
        <Link to="/" className="logo-section">
          <img 
            src="https://customer-assets.emergentagent.com/job_futurepods/artifacts/ujqro9f8_ai%20%281%29.png" 
            alt="Simplilearn.ai" 
            className="logo-image"
          />
        </Link>
        <nav className="dark-nav">
          <Link to="/" className={`dark-nav-link ${location.pathname === '/' ? 'active' : ''}`}>Home</Link>
          <Link to="/aiq" className={`dark-nav-link ${location.pathname === '/aiq' ? 'active' : ''}`}>AIQ</Link>
          <Link to="/masterclasses" className={`dark-nav-link ${location.pathname === '/masterclasses' ? 'active' : ''}`}>Masterclasses</Link>
          <Link to="/#programs" className="dark-nav-link">Programs</Link>
          <Link to="/learn" className={`dark-nav-link ${location.pathname === '/learn' ? 'active' : ''}`}>Learn</Link>
          <Link to="/#community" className="dark-nav-link">Community</Link>
          <div className="header-cta-buttons">
            <Link to="/aiq" className="btn-primary">
              Measure Your AIQ
              <ChevronRight size={20} />
            </Link>
            <Link to="/masterclasses" className="btn-primary-highlighted">
              Join Live Masterclass
              <ChevronRight size={20} />
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navigation;

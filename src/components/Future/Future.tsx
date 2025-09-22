import React from 'react';
import { FaSearch, FaRegHandshake, FaArrowRight } from 'react-icons/fa';
import './Future.css';

const Future: React.FC = () => {
  return (
    <section className="section future">
      <div className="container">
        <h2 className="section-title">Welcome to the Future</h2>
        <p className="section-subtitle">A seamless, secure platform that works for everyone</p>
        <div className="future-steps">
          <div className="step-connector"></div>
          <div className="step">
            <div className="step-icon-container"><FaSearch /></div>
            <h3>Discover</h3>
            <p>AI-powered matching connects brands with verified creators based on audience, engagement, and brand fit.</p>
          </div>
          <div className="step">
            <div className="step-icon-container"><FaRegHandshake /></div>
            <h3>Collaborate</h3>
            <p>Streamlined workflow tools handle negotiations, contracts, and project management in one place.</p>
          </div>
          <div className="step">
            <div className="step-icon-container"><FaArrowRight /></div>
            <h3>Succeed</h3>
            <p>Secure escrow payments and detailed analytics ensure successful campaigns and fair compensation.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Future;
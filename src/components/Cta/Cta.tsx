import React from 'react';
import './Cta.css';
import ctaImage from '../../assets/react.svg';

const Cta: React.FC = () => {
  return (
    <section className="section cta">
      <div className="container">
        <div className="cta-container">
          <div className="cta-image-container">
            <img src={ctaImage} alt="Team meeting" className="cta-image" />
          </div>
          <div className="cta-content">
            <h2 className="cta-title">
              Ready to Unlock <span className="gradient-text">Limitless Opportunity?</span>
            </h2>
            <p className="cta-subtitle">
              Join thousands of brands and creators who've transformed their collaboration experience with Collabflo.
            </p>
            <button className="btn-gradient">Get Started Now</button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Cta;
import React from 'react';
import './Hero.css';
import heroImage from '../../assets/react.svg';

const Hero: React.FC = () => {
  return (
    <section className="container">
      <div className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Where Brands and Creators Actually <span className="gradient-text">Connect</span>
          </h1>
          <p className="hero-subtitle">
            Seamless, secure influencer collaborations. No more broken processes, missed opportunities, or payment hassles.
          </p>
          <button className="btn-gradient">Get Started</button>
        </div>
        <div className="hero-image-container">
          <img src={heroImage} alt="Collaboration" className="hero-image" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
import React from 'react';
import { FaTimes } from 'react-icons/fa';
import './Challenges.css';

const Challenges: React.FC = () => {
  const brandChallenges = [
    "Endless searching for the right creators",
    "No way to verify authentic engagement",
    "Complex negotiations and unclear pricing"
  ];

  const creatorChallenges = [
    "Limited visibility to quality brands",
    "Delayed or missing payments",
    "Time-consuming back-and-forth communications"
  ];

  return (
    <section className="section container">
      <h2 className="section-title">The Old Way is Broken</h2>
      <p className="section-subtitle">
        Traditional influencer marketing is plagued with inefficiencies that hurt everyone
      </p>
      <div className="challenges-grid">
        <div className="challenge-card">
          <h3>Brand Challenges</h3>
          <ul className="challenge-list">
            {brandChallenges.map((item, index) => (
              <li key={index}>
                <FaTimes className="challenge-icon" /> {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="challenge-card">
          <h3>Creator Challenges</h3>
          <ul className="challenge-list">
            {creatorChallenges.map((item, index) => (
              <li key={index}>
                <FaTimes className="challenge-icon" /> {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Challenges;
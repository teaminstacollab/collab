import React from 'react';
import { FaChartBar, FaShieldAlt, FaBolt, FaArrowRight, FaUsers, FaHeadphones } from 'react-icons/fa';
import './Platform.css';

const Platform: React.FC = () => {
  const features = [
    { icon: <FaChartBar />, title: "Verified Analytics", description: "Real engagement metrics and audience insights you can trust, not inflated vanity numbers." },
    { icon: <FaShieldAlt />, title: "Secure Escrow", description: "Protected payments that release only when campaign milestones are met, ensuring fair deals for everyone." },
    { icon: <FaBolt />, title: "AI Discovery", description: "Smart matching algorithm finds the perfect creator-brand partnerships based on audience fit and values." },
    { icon: <FaArrowRight />, title: "Streamlined Workflow", description: "End-to-end project management from initial contact to campaign completion, all in one platform." },
    { icon: <FaUsers />, title: "Community Hub", description: "Connect with other professionals, share insights, and discover new opportunities in our exclusive community." },
    { icon: <FaHeadphones />, title: "Dedicated Support", description: "Expert support team available to help resolve issues and optimize your collaboration experience." }
  ];

  return (
    <section className="section container">
      <h2 className="section-title">An All-In-One Platform</h2>
      <p className="section-subtitle">Everything you need for successful influencer collaborations</p>
      <div className="platform-grid">
        {features.map((feature, index) => (
          <div className="feature-card" key={index}>
            <div className="feature-icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Platform;
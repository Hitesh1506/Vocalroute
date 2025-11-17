import React from 'react';
import { useNavigate } from 'react-router-dom';
import './LandingPage.css';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      <div className="hero-section">
        <div className="hero-content">
          <div className="brand-section">
            <div className="logo">
              <div className="logo-bg">
                <div className="transport-logo">
                  🎙️
                </div>
              </div>
            </div>
            <h1 className="title">🇮🇳 VocalRoute</h1>
            <p className="subtitle">Smart Voice Assistant for Indian Transport</p>
          </div>
          
          <div className="action-section">
            <div className="voice-demo">
              <div className="mic-button" onClick={() => navigate('/enquiry')}>
                🎙️
              </div>
              <p className="demo-text">Say: "Train 12001 status" or "Delhi to Mumbai fare"</p>
            </div>
            
            <div className="buttons">
              <button className="btn-primary" onClick={() => navigate('/enquiry')}>
                Start Voice Query
              </button>
              <button className="btn-secondary" onClick={() => navigate('/about')}>
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="features-section">
        <h2>Why VocalRoute?</h2>
        <div className="features">
          <div className="feature">
            <div className="feature-icon">🎙️</div>
            <h3>Voice First</h3>
            <p>Natural speech recognition in English & Hindi</p>
          </div>
          <div className="feature">
            <div className="feature-icon">⚡</div>
            <h3>Real-Time</h3>
            <p>Live updates for trains, buses & metro</p>
          </div>
          <div className="feature">
            <div className="feature-icon">🧠</div>
            <h3>Smart AI</h3>
            <p>Context-aware conversations</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
import React from 'react';
import './AboutPage.css';

const AboutPage = () => {
  return (
    <div className="about-page">
      <div className="about-container">
        <div className="about-header">
          <h1>🇮🇳 About VocalRoute</h1>
          <p>India's First Voice-Enabled Transport Assistant</p>
        </div>

        <div className="about-content">
          <div className="about-section">
            <h2>🚀 Project Description</h2>
            <p>
              VocalRoute is a revolutionary voice-enabled transport assistant designed specifically 
              for Indian commuters. Built to bridge the digital divide, it provides real-time 
              transport information through natural voice interactions in both English and Hindi. 
              The platform integrates multiple transport modes including trains, buses, and metro 
              systems across major Indian cities, making public transportation more accessible 
              and user-friendly for millions of daily commuters.
            </p>
          </div>

          <div className="about-section">
            <h2>🛠️ Technologies Used</h2>
            <div className="tech-grid">
              <div className="tech-category">
                <h3>🎨 Frontend</h3>
                <ul>
                  <li>React.js 18 - Modern UI framework</li>
                  <li>CSS3 - Responsive styling</li>
                  <li>Web Speech API - Voice recognition</li>
                  <li>SpeechSynthesis API - Text-to-speech</li>
                  <li>Axios - HTTP client</li>
                </ul>
              </div>
              <div className="tech-category">
                <h3>⚙️ Backend</h3>
                <ul>
                  <li>Node.js - Runtime environment</li>
                  <li>Express.js - Web framework</li>
                  <li>RESTful APIs - Service architecture</li>
                  <li>Helmet - Security middleware</li>
                  <li>CORS - Cross-origin support</li>
                </ul>
              </div>
              <div className="tech-category">
                <h3>🌐 APIs & Services</h3>
                <ul>
                  <li>Indian Railways API - Train data</li>
                  <li>IRCTC API - Live train status</li>
                  <li>Google Maps API - Location services</li>
                  <li>IP Geolocation - User location</li>
                  <li>Mock Transport APIs - Fallback data</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="about-section">
            <h2>👥 Developer Team</h2>
            <div className="team-info">
              <div className="team-card">
                <h3>🏗️ Project Architecture</h3>
                <p>Full-stack web application with microservices architecture</p>
              </div>
              <div className="team-card">
                <h3>🎯 Mission</h3>
                <p>Making Indian public transport accessible through voice technology</p>
              </div>
              <div className="team-card">
                <h3>💡 Innovation</h3>
                <p>First bilingual voice assistant for Indian transport systems</p>
              </div>
            </div>
            <p className="team-description">
              Developed with ❤️ for Indian commuters by a passionate team dedicated to 
              solving real-world transportation challenges through innovative technology solutions.
            </p>
          </div>

          <div className="about-section">
            <h2>🔮 Future Scope</h2>
            <div className="future-grid">
              <div className="future-phase">
                <h3>📱 Phase 1: Mobile Expansion</h3>
                <ul>
                  <li>Native Android & iOS apps</li>
                  <li>Offline voice recognition</li>
                  <li>Push notifications for delays</li>
                  <li>Widget support</li>
                </ul>
              </div>
              <div className="future-phase">
                <h3>🤖 Phase 2: AI Enhancement</h3>
                <ul>
                  <li>Machine learning route optimization</li>
                  <li>Predictive delay analysis</li>
                  <li>Personalized recommendations</li>
                  <li>Smart journey planning</li>
                </ul>
              </div>
              <div className="future-phase">
                <h3>🌍 Phase 3: Scale & Integration</h3>
                <ul>
                  <li>Support for 50+ Indian cities</li>
                  <li>Integration with booking platforms</li>
                  <li>Real-time crowd information</li>
                  <li>Multi-modal journey planning</li>
                </ul>
              </div>
              <div className="future-phase">
                <h3>🚀 Phase 4: Advanced Features</h3>
                <ul>
                  <li>AR navigation assistance</li>
                  <li>Voice-based ticket booking</li>
                  <li>Emergency assistance integration</li>
                  <li>Accessibility features for disabled users</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="about-section stats-section">
            <h2>📊 Project Statistics</h2>
            <div className="stats-grid">
              <div className="stat-item">
                <h3>19</h3>
                <p>Features Implemented</p>
              </div>
              <div className="stat-item">
                <h3>2</h3>
                <p>Languages Supported</p>
              </div>
              <div className="stat-item">
                <h3>3</h3>
                <p>Transport Modes</p>
              </div>
              <div className="stat-item">
                <h3>5</h3>
                <p>Development Phases</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
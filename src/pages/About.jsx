import React from 'react';
import '../styles/About.css';

const About = () => {
  return (
    <div className="about-page-wrapper">
      {/* LEFT DECORATION: Coordinates & Vertical Title */}
      <aside className="side-bar-left">
        <div className="coord-marker">6.1214° S, 106.9201° E</div>
        <div className="vertical-text">MARINE_BIOLOGY_SYSTEMS</div>
      </aside>

      <div className="about-main-content">
        <section className="bio-scanner">
          <div className="scanner-line"></div>
          <div className="bio-header">
            <span className="status-tag">Status: Final Year / Active</span>
            <h1 className="glitch-text">Personnel_Log</h1>
            <p className="bio-manifesto">
              I am a final-year undergraduate student in Marine Science. 
              I specialize in bridging the gap between <strong>Marine Ecosystems</strong> and 
              <strong> Digital Architecture</strong>.
            </p>
          </div>
        </section>

        <div className="ecosystem-grid">
          <div className="eco-block blue">
            <h3>Marine Science</h3>
            <ul>
              <li>PAH Analysis [GC-MS]</li>
              <li>Ecosystem Dynamics</li>
              <li>Oil Spill Modeling</li>
            </ul>
          </div>
          <div className="eco-block pink">
            <h3>Dev Stack</h3>
            <ul>
              <li>React + Vite</li>
              <li>Modern CSS / Grid</li>
              <li>Affiliate Marketing</li>
            </ul>
          </div>
          <div className="eco-block yellow">
            <h3>Interests</h3>
            <ul>
              <li>Urban Physics</li>
              <li>Vector Motion</li>
              <li>Ocean Ecology</li>
            </ul>
          </div>
        </div>

        <section className="field-logs">
          <h2 className="log-title">Field_Observations</h2>
          
          <div className="log-entry">
            <div className="log-point pulse"></div>
            <div className="log-details">
              <span className="log-date">2025 - INTERN</span>
              <h3>Pertamina Patra Niaga</h3>
              <p>Modeling oil spill dispersion at Integrated Terminal Plumpang.</p>
            </div>
          </div>

          <div className="log-entry">
            <div className="log-point pulse"></div>
            <div className="log-details">
              <span className="log-date">2025 - LEAD</span>
              <h3>Teaching Assistant</h3>
              <p>Guided Marine Ecosystem Dynamics, Statistics, and Tropical Ecology courses.</p>
            </div>
          </div>

          <div className="log-entry">
            <div className="log-point pulse"></div>
            <div className="log-details">
              <span className="log-date">RESEARCH</span>
              <h3>PAH Analysis</h3>
              <p>Investigating trace hydrocarbons in sediments using GC-MS technology.</p>
            </div>
          </div>
        </section>
      </div>

      {/* RIGHT DECORATION: System Specs & Specs List */}
      <aside className="side-bar-right">
        <div className="specs-box">
          <div className="spec-item"><span>RAM</span> 32GB_VIRTUAL</div>
          <div className="spec-item"><span>OS</span> REACT_VITE</div>
          <div className="spec-item"><span>LOC</span> JAKARTA_ID</div>
        </div>
        <div className="scroll-indicator">SCROLL_FOR_DATA</div>
      </aside>
    </div>
  );
};

export default About;
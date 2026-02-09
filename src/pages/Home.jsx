import React from 'react';
import '../styles/Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <header className="hero">
        <div className="hero-content">
            <h1 className="hero-title">
            Building <span className="text-blue">Digital</span> <br />
            Skyscapes <span className="text-pink">.</span>
            </h1>

            <p className="hero-subtitle">
            Minimalist Design | Modern Code | Urban Energy
            </p>

            <div className="hero-cta">
            <button className="btn-primary">View My Work</button>
            </div>
        </div>

        <div className="hero-visual"></div>
      </header>
      
      <section className="city-stats">
        <div className="stat-box"><h3>10000+</h3><p>Projects</p></div>
        <div className="stat-box"><h3>5+</h3><p>Years</p></div>
        <div className="stat-box"><h3>Specialist</h3><p>Insert Your Specialty</p></div>
      </section>
    </div>
  );
};

export default Home;
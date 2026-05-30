import React from 'react';
import { Link } from 'react-router-dom';
import "./About.css"

function About() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <h1>About us</h1>
        <p className="hero-subtitle">
          Skincare and beauty care are all about maintaining healthy, glowing skin by taking care of it daily. 
          Beauty care is not only about appearance, but also about feeling confident and comfortable in your own skin.
        </p>
      </section>

      <section className="about-grid">
        <div className="about-card">
          <div className="card-icon">✨</div>
          <h3>Our Philosophy</h3>
          <p>This includes cleansing, moisturizing, and protecting the skin from sun damage and pollution. Good skincare helps prevent common issues like dryness and irritation.</p>
        </div>

        <div className="about-card">
          <div className="card-icon">🌸</div>
          <h3>Natural Balance</h3>
          <p>We craft our routines and selections while supporting your skin's natural balance, giving you clean formulas that reveal your authentic radiance effortlessly.</p>
        </div>

        <div className="about-card">
          <div className="card-icon">🌿</div>
          <h3>Pure Ingredients</h3>
          <p>Every product is selected to ensure premium, plant-powered vitamin fusions designed to lift, smooth, and restore youthful vibrance to all skin types.</p>
        </div>
      </section>

      <section className="about-banner">
        <div className="banner-content">
          <h2>Reveal Your Glow</h2>
          <p>Explore clean formulations engineered specifically for real, authentic results.</p>
          <Link to="/Products" className="banner-btn" >Explore Collection</Link>
        </div>
      </section>
    </div>
  );
}

export default About;
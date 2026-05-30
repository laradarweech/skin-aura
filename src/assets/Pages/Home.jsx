import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import "./Home.css";

function Home() {
   


const shopnow = () => {
    alert(`Thank u for your purchase ✨`);
}
    return (
        <>
            
            <div className="home-page">
                
             

                <section className="hero-section">
                    <div className="hero-content">
                        <span className="hero-subtitle">NEW COLLECTION</span>
                        <h1 className="hero-title">Glow like<br />never before!</h1>
                        <button className="shop-btn" onClick={() => shopnow()}>SHOP NOW</button>
                    </div>
                    <div className="hero-image-container">
                        <img src="/images/products.jpg" alt="SkinAura Premium Collection" className="hero-main-img" />
                    </div>
                </section>

            
             <section className="featured-product-section">
  <div className="section-header">
    <span className="section-subtitle">Our Pride</span>
    <h2 className="featured-title">Featured Collection</h2>
  </div>

  <div className="premium-split-container">
    <div className="info-card">
      <h3 className="collection-name">The Essential Routine Kit</h3>
      <p className="collection-pitch">
        Your daily blueprint for healthy skin. Four core formulas crafted to purify, treat, hydrate, and shield your skin from dawn to dusk.
      </p>
      
      <ul className="product-highlights">
        <li>✨ <strong>Gentle Cleanser:</strong> Washes away oil and impurities without stripping away essential moisture.</li>
        <li>🌸 <strong>Radiance Serum:</strong> A concentrated treatment packed with active botanicals to balance and brighten.</li>
        <li>🌿 <strong>Deep Moisturizer:</strong> A silky, protective cream that locks in hydration all day long.</li>
        <li>☀️ <strong>Invisible Sunscreen:</strong> Ultra-lightweight SPF protection that guards your glow without any white cast.</li>
      </ul>

      <Link to="/Products" className="premium-cta-btn">
        Explore The Collection
      </Link>
    </div>

    <div className="visual-card">
  <div className="visual-steps-container">
    <div className="visual-step-item">
      <span className="visual-step-number">01</span>
      <div className="visual-step-text">
        <h5>CLEANSE</h5>
        <p>Gentle Cleanser washes away impurities without stripping moisture.</p>
      </div>
    </div>

    <div className="visual-step-item">
      <span className="visual-step-number">02</span>
      <div className="visual-step-text">
        <h5>TREAT</h5>
        <p>Radiance Serum balances, brightens, and targets skin concerns.</p>
      </div>
    </div>

    <div className="visual-step-item">
      <span className="visual-step-number">03</span>
      <div className="visual-step-text">
        <h5>HYDRATE</h5>
        <p>Deep Moisturizer seals in hydration and locks your natural glow.</p>
      </div>
    </div>

    <div className="visual-step-item">
      <span className="visual-step-number">04</span>
      <div className="visual-step-text">
        <h5>PROTECT</h5>
        <p>Invisible Sunscreen shields against UV damage without white cast.</p>
      </div>
    </div>
  </div>

  <div className="visual-overlay">
    <span className="visual-tag">4-Step System</span>
    <h4>Clean Formulas. Real Results.</h4>
    <p>No parabens, no synthetic fragrances, no compromises.</p>
  </div>
</div>
  </div>
</section>
       

                <section className="promo-banner">
                    <div className="promo-content">
                        <h2>Spring Beauty Sale<br />Up to 40% Off</h2>
                        <p>Experience luxurious formulas designed to treat your skin with clean ingredients, ultimate hydration, and an unforgettable radiant finish.</p>
                        <button className="shop-btn"  onClick={() => shopnow()}>SHOP NOW</button>
                    </div>
                    <div className="promo-image-container">
                        <img src="/images/spring.jpg" alt="Spring Sale Products" />
                    </div>
                </section>

                <section className="tips-section">
                    <div className="tips-grid">
                        <div className="tip-card">
                            <div className="tip-img-wrapper">
                                <img src="/images/dull skin.jpg" alt="Skincare Texture" />
                            </div>
                            <div className="tip-info">
                                <h3>HYDRATION SECRETS</h3>
                                <p>Discover how our premium clean ingredients revive tired, dull skin overnight.</p>
                                <Link to="/tips" className="read-more">Read More →</Link>
                            </div>
                        </div>

                        <div className="tip-card">
                            <div className="tip-img-wrapper">
                                <img src="/images/organic.jpg" alt="Cream Ingredients" />
                            </div>
                            <div className="tip-info">
                                <h3>ORGANIC GLOW</h3>
                                <p>Why switching to toxin-free formulas is the ultimate treatment your skin deserves.</p>
                                <Link to="/tips" className="read-more">Read More →</Link>
                            </div>
                        </div>

                        <div className="tip-card">
                            <div className="tip-img-wrapper">
                                <img src="/images/daily.jpg" alt="Model Skin Care" />
                            </div>
                            <div className="tip-info">
                                <h3>DAILY ESSENTIALS</h3>
                                <p>A simple, elegant 3-step routine perfect for maintaining a luxury cosmetic base.</p>
                                <Link to="/tips" className="read-more">Read More →</Link>
                            </div>
                        </div>
                    </div>
                </section>

                
            </div>
        </>
    );
}

export default Home;
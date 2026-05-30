import React, { useState } from 'react';
import "./Tips.css"
function Tips() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedTipId, setSelectedTipId] = useState(null);

  const tipsData = [
    {
      id: 'hydration',
      title: 'HYDRATION SECRETS',
      intro: 'Discover how our premium clean ingredients revive tired, dull skin overnight.',
      content: 'True deep-skin hydration starts by targeting the deeper levels of your skin layers. Incorporating a pure hyaluronic acid serum right after washing your face locks water molecules directly into your skin. For overnight transformation, layering a barrier-repairing clean lipid cream ensures that moisture remains trapped, eliminating dullness and reviving fatigued tissue cells while your body rests.',
      moreInfo: 'Pro Tip: Apply your skin products onto a damp face. This simple shift increases product absorption up to tenfold!'
    },
    {
      id: 'organic',
      title: 'ORGANIC GLOW',
      intro: 'Why switching to toxin-free formulas is the ultimate treatment your skin deserves.',
      content: 'Commercial beauty lines often contain heavy parabens, micro-plastics, and synthetic fragrances that trigger underlying inflammation, leading to premature aging and irritation. Shifting to certified plant-powered, cold-pressed botanicals supplies your cells with rich antioxidants. These compounds help naturally shield your skin against environmental toxins and daily smoke pollutants.',
      moreInfo: 'Key Ingredients to look out for: Cold-pressed Rosehip Oil, Bakuchiol (a natural retinol alternative), and Green Tea Extract.'
    },
    {
      id: 'daily',
      title: 'DAILY ESSENTIALS',
      intro: 'A simple, elegant 3-step routine perfect for maintaining a luxury cosmetic base.',
      content: 'A radiant cosmetic base requires an organized, simple approach. Step 1: Use a balanced, non-foaming hydrating milk cleanser to remove debris without stripping natural oils. Step 2: Smooth an antioxidant moisturizer containing Vitamin C or Niacinamide to brighten and balance out red tones. Step 3: Seal everything with an ultra-fine, lightweight SPF 50 mineral shield.',
      moreInfo: 'Remember: Consistency beats complexity every time. Keep your daily morning baseline simple and let your skin rest naturally.'
    }
  ];

  const handleReadMore = (id) => {
    setSelectedTipId(id);
    setCurrentPage('tips-detail');
  };

  const activeTip = tipsData.find(tip => tip.id === selectedTipId);

  return (
    <div className="back">
    <div className="app-container">
      <main className="main-content">
        {currentPage === 'home' && (
          <div className="products">
            <div className="product-container">
              {tipsData.map((tip) => (
                <div className="card" key={tip.id}>
                  <h3>{tip.title}</h3>
                  <p>{tip.intro}</p>
                  <button className="read-more-btn" onClick={() => handleReadMore(tip.id)}>
                    Read More &rarr;
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {currentPage === 'tips-detail' && activeTip && (
          <div className="tips-detail-page">
            <button className="back-btn" onClick={() => setCurrentPage('home')}>
              &larr; Back to Tips
            </button>
            <div className="tips-detail-container">
              <span className="tip-badge">Skincare Guide</span>
              <h1>{activeTip.title}</h1>
              <p className="tip-lead-text">{activeTip.intro}</p>
              <hr />
              <div className="tip-body-content">
                <p>{activeTip.content}</p>
                <div className="tip-extra-card">
                  <h4>Expert Recommendation</h4>
                  <p>{activeTip.moreInfo}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
    </div>
  );
}

export default Tips;
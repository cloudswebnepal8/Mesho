import React from 'react';
import './HeroBanner.scss';

export default function HeroBanner() {
  return (
    <div className="hero-container">
      {/* Left Content Area */}  
      <div className="hero-left">
        <div className="text-wrapper">
          <h1 className="title">Explore Our Collection</h1>
          <p className="subtitle">
            Discover and shop a wide variety of collections for every occasion.
          </p>
          <button className="shop-btn">Shop Now</button>
        </div>
      </div>
      {/* Right Image Area */}
      <div className="hero-right">
        <img
          src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1000"
          alt="Woman in red and white striped dress jumping with suitcase"
          className="hero-image"
        />
      </div>

      {/* Bottom Sub-bar */}
      <div className="bottom-bar">
        <span>EXPLORE NEW AND POPULAR STYLES</span>
      </div>
    </div>
    
  );
}
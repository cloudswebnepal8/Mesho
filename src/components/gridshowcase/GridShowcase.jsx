import React from 'react';
import './GridShowcase.scss';

export default function GridShowcase() {
  return (
    <div className="grid-showcase-container">
      {/* Grid Section */}
      <div className="showcase-grid">
        {/* Main Large Left Banner */}
        <div className="grid-item large-banner">
          <img
            src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1000"
            alt="Pink jacket and outfit"
          />
        </div>
        {/* Top Middle Card */}
        <div className="grid-item medium-card">
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800"
            alt="Woman with hat"
          />
        </div>

        {/* Top Right Card */}
        <div className="grid-item medium-card">
          <img
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800"
            alt="Man in leather jacket with car"
          />
        </div>
        {/* Bottom Middle Card */}
        <div className="grid-item medium-card">
          <img
            src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800"
            alt="Diamond ring"
          />
        </div>
        {/* Bottom Right Card */}
        <div className="grid-item medium-card">
          <img
            src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800"
            alt="Headphones"
          />
        </div>
      </div>
      {/* Bottom Action Bar */}
      <div className="shop-category-bar">
        <span>SHOP BY CATEGORY</span>
      </div>
    </div>   
    
  );
}
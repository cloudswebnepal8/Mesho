import React from 'react';
import './Promobanner.scss';

export default function PromoBanner() {
  return (
    <div className="promo-container font-sans">
      {/* Main Banner */}
      <div className="promo-banner">
        {/* Subtle Background Pattern */}
        <div className="banner-pattern" />
        {/* Left Section: Models */}
        <div className="models-section">
          {/* Decorative Arch Accents */}
          <div className="arch arch-pink" />
          <div className="arch arch-blue" />
          {/* Man Image Placeholder */}
          <div className="model-wrapper">
            <img 
              src="./img/man.png" 
              alt="Man smiling with sunglasses" 
              className="model-img"
            />
          </div>

          {/* Woman Image Placeholder */}
          <div className="model-wrapper">
            <img 
              src="./img/ariana.png" 
              alt="Woman in yellow dress excited" 
              className="model-img"
            />
          </div>
        </div>
        {/* Right Section: Details & CTA */}
        <div className="content-section">
          {/* QR Code Block */}
          <div className="qr-block">
            <p className="offer-text">
              Upto <span className="highlight">35% OFF</span> on your first order
            </p>
            <p className="disclaimer">*Only on App</p>
            
            <div className="qr-wrapper">
              <img 
                src="https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=https://example.com" 
                alt="Scan QR Code" 
                className="qr-img"
              />
            </div>
            <span className="scan-label">Scan now to install</span>
          </div>

          {/* Text & Button Block */}
          <div className="cta-block">
            <div className="headings">
              <h2>Smart Shopping</h2>
              <h3>Trusted by Millions</h3>
            </div>

            <button className="cta-button">Shop Now</button>
          </div>
        </div>
      </div>

      {/* Bottom Feature Bar */}
      <div className="feature-bar">
        <div className="feature-item">
          <span className="icon">📦</span>
          <span>7 Days Easy Return</span>
        </div>

        <div className="divider" />

        <div className="feature-item">
          <span className="icon">💵</span>
          <span>Cash on Delivery</span>
        </div>

        <div className="divider" />

        <div className="feature-item">
          <span className="icon">🏷️</span>
          <span>Lowest Prices</span>
        </div>
      </div>
    </div>
  );
}
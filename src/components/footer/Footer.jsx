import React from 'react'
import './Footer.scss'

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        
        {/* Column 1: Brand & App Download */}
        <div className="footer-column brand-info">
          <h2 className="footer-logo">meesho</h2>
          <p className="footer-tagline">
            Lowest Prices, Best Quality Shopping at your fingertips.
          </p>
          <div className="app-download">
            <span className="download-title">Download the Meesho App</span>
            <div className="download-buttons">
              <button className="app-btn">Google Play</button>
              <button className="app-btn">App Store</button>
            </div>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="footer-column">
          <h3>Shop</h3>
          <ul>
            <li><a href="#women">Women Weaving</a></li>
            <li><a href="#men">Men Apparel</a></li>
            <li><a href="#electronics">Electronics</a></li>
            <li><a href="#jewellery">Jewellery</a></li>
            <li><a href="#furniture">Furniture</a></li>
          </ul>
        </div>

        {/* Column 3: Company Policies */}
        <div className="footer-column">
          <h3>Useful Links</h3>
          <ul>
            <li><a href="#become-supplier">Become a Supplier</a></li>
            <li><a href="#newsroom">Newsroom</a></li>
            <li><a href="#careers">Careers</a></li>
            <li><a href="#sitemap">Sitemap</a></li>
            <li><a href="#legal">Legal & Compliance</a></li>
          </ul>
        </div>

        {/* Column 4: Customer Help */}
        <div className="footer-column">
          <h3>Contact Us</h3>
          <ul>
            <li><a href="#help">Help Center</a></li>
            <li><a href="#returns">Returns & Refunds</a></li>
            <li><a href="#shipping">Shipping Policy</a></li>
            <li><a href="#orders">Track Orders</a></li>
          </ul>
        </div>

      </div>

      <hr className="footer-divider" />

      {/* Bottom Bar: Copyright & Socials */}
      <div className="footer-bottom">
        <p className="copyright"> Meesho. All rights reserved.</p>
        
      </div>
    </footer>
  )
}

export default Footer
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer page-container" style={{
      marginTop: '60px',
      padding: '40px 20px',
      borderTop: '1px solid var(--border)',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '40px',
      background: 'white',
      borderRadius: 'var(--radius-lg)'
    }}>
      <div>
        <h3 style={{ marginBottom: '15px', color: 'var(--primary)', fontWeight: '700' }}>Amaranta Florals</h3>
        <p style={{ color: 'var(--text-light)', lineHeight: '1.6' }}>
          Bringing nature's finest blooms to your doorstep. Premium floral arrangements for every occasion.
        </p>
      </div>
      <div>
        <h4 style={{ marginBottom: '15px' }}>Quick Links</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <Link to="/" style={{ color: 'var(--text-light)' }}>Home</Link>
          <Link to="/products" style={{ color: 'var(--text-light)' }}>Shop</Link>
          <Link to="/admin" style={{ color: 'var(--text-light)' }}>Admin Portal</Link>
        </div>
      </div>
      <div>
        <h4 style={{ marginBottom: '15px' }}>Contact</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', color: 'var(--text-light)' }}>
          <span>📍 123 Floral Street, Bloom City</span>
          <span>📞 +91 98765 43210</span>
          <span>✉️ hello@amarantaflorals.com</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

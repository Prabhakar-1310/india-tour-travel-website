import React from 'react';
import { Compass, Phone, Mail, MapPin } from 'lucide-react';
import { BRAND } from '../config/brand';

export default function Footer({ onSelectCategory, onNavigate, onOpenAdmin }) {
  const styles = ['Spiritual', 'Heritage', 'Hills', 'Nature', 'Beach', 'Adventure'];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.9rem' }}>
              <div className="brand-mark">
                <Compass size={20} />
              </div>
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.8rem',
                  fontWeight: 700,
                  color: '#fff',
                }}
              >
                {BRAND.name}
              </span>
            </div>
            <p style={{ margin: '0 0 1rem', fontSize: '0.88rem', lineHeight: 1.6, maxWidth: 320 }}>
              {BRAND.tagline}. Thoughtfully paced spiritual circuits, heritage trails, coastal
              getaways, and hill escapes across India.
            </p>
            <div style={{ display: 'grid', gap: '0.45rem', fontSize: '0.83rem' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <Phone size={14} /> {BRAND.supportPhone}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <Mail size={14} /> {BRAND.supportEmail}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <MapPin size={14} /> {BRAND.address}
              </span>
            </div>
          </div>

          <div>
            <h4>Travel Styles</h4>
            <ul className="footer-links">
              {styles.map((cat) => (
                <li key={cat}>
                  <button
                    onClick={() => {
                      onSelectCategory(cat);
                      onNavigate('packages');
                    }}
                  >
                    {cat} Tours
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Popular Circuits</h4>
            <ul className="footer-links">
              <li>
                <button onClick={() => onNavigate('packages')}>Varanasi &amp; Ayodhya Yatra</button>
              </li>
              <li>
                <button onClick={() => onNavigate('packages')}>Agra &amp; Mathura-Vrindavan</button>
              </li>
              <li>
                <button onClick={() => onNavigate('packages')}>Delhi &amp; Golden Triangle</button>
              </li>
              <li>
                <button onClick={() => onNavigate('packages')}>Kerala Backwaters &amp; Munnar</button>
              </li>
              <li>
                <button onClick={() => onNavigate('packages')}>Puri Jagannath &amp; Konark</button>
              </li>
              <li>
                <button onClick={() => onNavigate('packages')}>Coorg, Hampi &amp; Ooty (BLR)</button>
              </li>
              <li>
                <button onClick={() => onNavigate('destinations')}>What to Visit Guides</button>
              </li>
              <li>
                <button onClick={onOpenAdmin}>Admin Pricing Portal</button>
              </li>
            </ul>
          </div>

          <div>
            <h4>Plan With Confidence</h4>
            <p style={{ margin: '0 0 0.85rem', fontSize: '0.85rem', lineHeight: 1.55 }}>
              Every package comes with a fixed starting city, verified hotels, private AC transfers,
              and customizable pace for families, couples, and senior travelers.
            </p>
            {BRAND.isPlaceholderName && (
              <div
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.14)',
                  borderRadius: '10px',
                  padding: '0.65rem 0.8rem',
                  fontSize: '0.76rem',
                  color: 'rgba(255,255,255,0.78)',
                }}
              >
                Placeholder brand name active — rename in{' '}
                <code style={{ color: '#f8c49a' }}>src/config/brand.js</code> anytime.
              </div>
            )}
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {BRAND.name} Travel. All rights reserved.</span>
          <span>Photos sourced from Wikimedia Commons · Crafted for effortless trip planning.</span>
        </div>
      </div>
    </footer>
  );
}

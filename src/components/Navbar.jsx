import React, { useState, useRef, useEffect } from 'react';
import {
  Compass,
  Heart,
  LogOut,
  Briefcase,
  User,
  Menu,
  X,
  ChevronDown,
  Shield,
} from 'lucide-react';
import { BRAND } from '../config/brand';

export default function Navbar({
  user,
  wishlistCount,
  bookingsCount,
  activeSection,
  onNavigate,
  onOpenAuth,
  onOpenTrips,
  onOpenAdmin,
  onLogout,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropRef = useRef(null);

  useEffect(() => {
    function handleOutside(e) {
      if (dropRef.current && !dropRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const initials = user
    ? user.name
        .split(' ')
        .map((n) => n[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : '';

  const navItems = [
    { id: 'packages', label: 'Tour Packages' },
    { id: 'destinations', label: 'What to Visit' },
    { id: 'why-us', label: 'Why Us' },
  ];

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <button className="brand" onClick={() => onNavigate('top')} aria-label="Home">
          <div className="brand-mark">
            <Compass size={20} />
          </div>
          <div>
            <span className="brand-name">{BRAND.name}</span>
            <span className="brand-sub">India Journeys</span>
          </div>
        </button>

        <nav className="nav-links" aria-label="Primary">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
              onClick={() => onNavigate(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            className="btn btn-outline btn-sm nav-admin-btn"
            onClick={onOpenAdmin}
            title="Manage tour pricing"
          >
            <Shield size={14} /> Admin
          </button>

          <button
            className="icon-btn"
            aria-label="Saved tours"
            title="Saved tours"
            onClick={() => onOpenTrips('saved')}
          >
            <Heart size={18} />
            {wishlistCount > 0 && <span className="badge-count">{wishlistCount}</span>}
          </button>

          {user ? (
            <div className="user-menu-wrap" ref={dropRef}>
              <button className="user-chip" onClick={() => setMenuOpen((o) => !o)}>
                <span className="user-avatar">{initials}</span>
                <span>{user.name.split(' ')[0]}</span>
                <ChevronDown size={14} />
              </button>
              {menuOpen && (
                <div className="user-dropdown">
                  <div className="user-dropdown-head">
                    <div className="user-dropdown-name">{user.name}</div>
                    <div className="user-dropdown-email">{user.email}</div>
                  </div>
                  <button
                    className="dropdown-item"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenTrips('bookings');
                    }}
                  >
                    <Briefcase size={15} /> My Trips ({bookingsCount})
                  </button>
                  <button
                    className="dropdown-item"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenTrips('saved');
                    }}
                  >
                    <Heart size={15} /> Saved Packages ({wishlistCount})
                  </button>
                  <button
                    className="dropdown-item danger"
                    onClick={() => {
                      setMenuOpen(false);
                      onLogout();
                    }}
                  >
                    <LogOut size={15} /> Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              className="btn btn-primary btn-sm nav-login-btn"
              onClick={() => onOpenAuth('login')}
            >
              <User size={15} /> <span className="nav-login-label">Login / Sign Up</span>
              <span className="nav-login-short">Login</span>
            </button>
          )}

          <button
            className="icon-btn mobile-menu-btn"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mobile-drawer">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`mobile-drawer-link ${activeSection === item.id ? 'active' : ''}`}
              onClick={() => {
                setMobileOpen(false);
                onNavigate(item.id);
              }}
            >
              {item.label}
            </button>
          ))}
          <button
            className="mobile-drawer-link"
            onClick={() => {
              setMobileOpen(false);
              onOpenTrips('saved');
            }}
          >
            <Heart size={16} /> Saved Packages ({wishlistCount})
          </button>
          {user && (
            <button
              className="mobile-drawer-link"
              onClick={() => {
                setMobileOpen(false);
                onOpenTrips('bookings');
              }}
            >
              <Briefcase size={16} /> My Trips ({bookingsCount})
            </button>
          )}
          <button
            className="mobile-drawer-link"
            onClick={() => {
              setMobileOpen(false);
              onOpenAdmin();
            }}
          >
            <Shield size={16} /> Admin Pricing Portal
          </button>
          {!user && (
            <button
              className="btn btn-primary"
              style={{ width: '100%', marginTop: '0.35rem', minHeight: 44 }}
              onClick={() => {
                setMobileOpen(false);
                onOpenAuth('login');
              }}
            >
              <User size={16} /> Login / Create Account
            </button>
          )}
        </div>
      )}
    </header>
  );
}

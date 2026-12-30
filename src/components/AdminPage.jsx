import React, { useState, useMemo } from 'react';
import {
  ArrowLeft,
  Shield,
  Lock,
  LogOut,
  Search,
  RotateCcw,
  IndianRupee,
  ClipboardList,
  PhoneCall,
  CheckCircle2,
  MapPin,
  X,
} from 'lucide-react';
import { BRAND } from '../config/brand';
import { TOURS, TOUR_CATEGORIES, formatINR } from '../data/tours';
import { DESTINATION_IMAGES } from '../data/images';
import {
  isAdminAuthenticated,
  setAdminAuthenticated,
  countPricedTours,
  getSavedTourPrice,
} from '../utils/pricing';
import { getAllBookingsForAdmin } from '../utils/auth';

export default function AdminPage({
  pricingMap,
  onSaveTourPrice,
  onResetAllPrices,
  onBackToSite,
  showToast,
}) {
  const [authed, setAuthed] = useState(() => isAdminAuthenticated());
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState('pricing');

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [drafts, setDrafts] = useState({});

  const stats = useMemo(() => countPricedTours(pricingMap, TOURS), [pricingMap]);
  const inquiries = useMemo(() => getAllBookingsForAdmin(), [activeTab, authed]);

  const filteredTours = useMemo(() => {
    const q = search.trim().toLowerCase();
    return TOURS.filter((tour) => {
      if (category !== 'All' && tour.category !== category) return false;
      if (q) {
        const hay = `${tour.title} ${tour.startCity} ${tour.route} ${tour.category} ${tour.region}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [search, category]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (passcode === BRAND.adminPasscode) {
      setAdminAuthenticated(true);
      setAuthed(true);
      setAuthError('');
      showToast('Signed in to Admin Pricing Portal');
    } else {
      setAuthError(`Incorrect passcode. Demo passcode is "${BRAND.adminPasscode}".`);
    }
  };

  const handleSignOut = () => {
    setAdminAuthenticated(false);
    setAuthed(false);
    setPasscode('');
    showToast('Signed out of Admin portal');
  };

  const getInputValue = (tourId) => {
    if (tourId in drafts) return drafts[tourId];
    const saved = getSavedTourPrice(pricingMap, tourId);
    return saved !== null ? String(saved) : '';
  };

  const handleSave = (tour) => {
    const val = getInputValue(tour.id).trim();
    onSaveTourPrice(tour.id, val === '' ? null : Number(val));
    setDrafts((prev) => {
      const next = { ...prev };
      delete next[tour.id];
      return next;
    });
    showToast(
      val === ''
        ? `Cleared price for ${tour.title} (now Contact for Price)`
        : `Saved ${formatINR(val)} for ${tour.title}`
    );
  };

  const handleClear = (tour) => {
    onSaveTourPrice(tour.id, null);
    setDrafts((prev) => {
      const next = { ...prev };
      delete next[tour.id];
      return next;
    });
    showToast(`Reset ${tour.title} to Contact for Price`);
  };

  const handleResetEverything = () => {
    if (
      window.confirm(
        'Reset ALL tour prices back to blank ("Contact for Price")? This cannot be undone.'
      )
    ) {
      onResetAllPrices();
      setDrafts({});
      showToast('All prices cleared — site now shows Contact for Price');
    }
  };

  if (!authed) {
    return (
      <div className="admin-shell">
        <header className="admin-topbar">
          <div className="container admin-topbar-inner">
            <button className="btn btn-outline btn-sm" onClick={onBackToSite}>
              <ArrowLeft size={15} /> Back to Website
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 700 }}>
              <Shield size={17} color="var(--primary)" /> {BRAND.name} Admin
            </div>
          </div>
        </header>

        <div className="admin-login-wrap">
          <div className="admin-login-card">
            <div className="trust-icon" style={{ margin: '0 auto 1rem', width: 52, height: 52 }}>
              <Lock size={22} />
            </div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', margin: '0 0 0.35rem', textAlign: 'center' }}>
              Admin Pricing Portal
            </h1>
            <p style={{ margin: '0 0 1.25rem', color: 'var(--ink-soft)', fontSize: '0.9rem', textAlign: 'center' }}>
              Set or update the starting price for each tour. Unpriced tours automatically display{' '}
              <strong>Contact for Price</strong>.
            </p>

            <div className="demo-hint">
              <span>
                <strong>Demo passcode:</strong> {BRAND.adminPasscode}
              </span>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => {
                  setPasscode(BRAND.adminPasscode);
                  setAuthError('');
                }}
              >
                Fill
              </button>
            </div>

            {authError && <div className="alert-error">{authError}</div>}

            <form onSubmit={handleLogin}>
              <div className="form-field">
                <label htmlFor="admin-pass">Admin Passcode</label>
                <input
                  id="admin-pass"
                  type="password"
                  autoComplete="current-password"
                  className="form-control"
                  placeholder="Enter passcode"
                  required
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                />
              </div>
              <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
                Unlock Admin Dashboard
              </button>
            </form>
            <p style={{ fontSize: '0.74rem', color: 'var(--ink-muted)', textAlign: 'center', margin: '0.9rem 0 0' }}>
              Change the demo passcode in <code>src/config/brand.js</code> or swap for real server auth before launch.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-shell">
      <header className="admin-topbar">
        <div className="container admin-topbar-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <button className="btn btn-outline btn-sm" onClick={onBackToSite}>
              <ArrowLeft size={15} /> Back to Website
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 800, fontSize: '0.96rem' }}>
              <Shield size={17} color="var(--primary)" /> {BRAND.name} Admin Pricing
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
            <button
              className="btn btn-outline btn-sm"
              style={{ color: 'var(--danger)' }}
              onClick={handleResetEverything}
              disabled={stats.priced === 0}
            >
              <RotateCcw size={14} /> Clear All Prices
            </button>
            <button className="btn btn-ghost btn-sm" onClick={handleSignOut}>
              <LogOut size={14} /> Lock Admin
            </button>
          </div>
        </div>
      </header>

      <main className="container" style={{ padding: '2rem 0 4rem' }}>
        <div className="admin-kpi-grid">
          <div className="admin-kpi">
            <span className="admin-kpi-label">Total Tours</span>
            <strong className="admin-kpi-value">{stats.total}</strong>
            <span className="admin-kpi-sub">each with a fixed starting city</span>
          </div>
          <div className="admin-kpi">
            <span className="admin-kpi-label">Prices Published</span>
            <strong className="admin-kpi-value" style={{ color: 'var(--success)' }}>
              {stats.priced}
            </strong>
            <span className="admin-kpi-sub">live on website</span>
          </div>
          <div className="admin-kpi">
            <span className="admin-kpi-label">Showing “Contact for Price”</span>
            <strong className="admin-kpi-value" style={{ color: 'var(--accent)' }}>
              {stats.total - stats.priced}
            </strong>
            <span className="admin-kpi-sub">no price set yet</span>
          </div>
          <div className="admin-kpi">
            <span className="admin-kpi-label">Customer Quote Requests</span>
            <strong className="admin-kpi-value">{inquiries.length}</strong>
            <span className="admin-kpi-sub">submitted from site</span>
          </div>
        </div>

        <div className="detail-tabs" style={{ marginBottom: '1.5rem' }}>
          <button
            className={`detail-tab ${activeTab === 'pricing' ? 'active' : ''}`}
            onClick={() => setActiveTab('pricing')}
          >
            <IndianRupee size={14} style={{ verticalAlign: '-2px', marginRight: '4px' }} />
            Manage Tour Prices ({TOURS.length})
          </button>
          <button
            className={`detail-tab ${activeTab === 'inquiries' ? 'active' : ''}`}
            onClick={() => setActiveTab('inquiries')}
          >
            <ClipboardList size={14} style={{ verticalAlign: '-2px', marginRight: '4px' }} />
            Quote Requests ({inquiries.length})
          </button>
        </div>

        {activeTab === 'pricing' && (
          <>
            <div className="admin-filter-row">
              <div className="admin-search-wrap">
                <Search size={16} color="var(--ink-muted)" />
                <input
                  type="text"
                  placeholder="Search tour by name, starting city, or route…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <div className="cat-pills">
                {TOUR_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    className={`cat-pill ${category === cat ? 'active' : ''}`}
                    onClick={() => setCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="admin-tour-list">
              {filteredTours.map((tour) => {
                const saved = getSavedTourPrice(pricingMap, tour.id);
                const val = getInputValue(tour.id);
                const isDirty =
                  tour.id in drafts && val !== (saved !== null ? String(saved) : '');

                return (
                  <div className="admin-single-row" key={tour.id}>
                    <div className="admin-tour-head-left">
                      <img
                        src={DESTINATION_IMAGES[tour.imageKey] || `/images/${tour.imageKey}.jpg`}
                        alt={tour.title}
                      />
                      <div>
                        <div className="admin-tour-title">{tour.title}</div>
                        <div className="admin-tour-meta" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.18rem' }}>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', color: 'var(--primary)', fontWeight: 700 }}>
                            <MapPin size={12} /> Starts from {tour.startCity}
                          </span>
                          <span>{tour.duration}</span>
                          <span>{tour.category}</span>
                        </div>
                      </div>
                    </div>

                    <div className="admin-single-controls">
                      <span className={`admin-status-chip ${saved !== null ? 'priced' : 'unpriced'}`}>
                        {saved !== null ? (
                          <>
                            <CheckCircle2 size={13} /> {formatINR(saved)}
                          </>
                        ) : (
                          <>
                            <PhoneCall size={13} /> Contact for Price
                          </>
                        )}
                      </span>

                      <div className="admin-price-input-group" style={{ width: 175 }}>
                        <span className="admin-rupee">₹</span>
                        <input
                          type="number"
                          min={0}
                          step={100}
                          placeholder="Enter price"
                          value={val}
                          onChange={(e) =>
                            setDrafts((prev) => ({
                              ...prev,
                              [tour.id]: e.target.value,
                            }))
                          }
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') handleSave(tour);
                          }}
                        />
                      </div>

                      <button
                        type="button"
                        className={`btn btn-sm ${isDirty ? 'btn-accent' : 'btn-primary'}`}
                        onClick={() => handleSave(tour)}
                      >
                        Save
                      </button>

                      {saved !== null && (
                        <button
                          type="button"
                          className="icon-btn"
                          style={{ width: 34, height: 34 }}
                          title="Clear price (revert to Contact for Price)"
                          onClick={() => handleClear(tour)}
                        >
                          <X size={14} />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <p style={{ margin: '1rem 0 0', fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
              Tip: Entered prices are Comfort (3★) base prices per person. Premium (4★) and Luxury
              (5★) calculate automatically at 1.28× and 1.65× inside the booking modal. Leave blank to
              display “Contact for Price”.
            </p>
          </>
        )}

        {activeTab === 'inquiries' && (
          <div>
            {inquiries.length === 0 ? (
              <div className="empty-state">
                <h3>No quote requests yet</h3>
                <p>
                  When logged-in travelers click “Request Price Quote” or “Request Booking” on a
                  tour, their details appear right here.
                </p>
              </div>
            ) : (
              inquiries.map((inq) => (
                <div className="trip-card" key={inq.id}>
                  <img
                    src={DESTINATION_IMAGES[inq.imageKey] || `/images/${inq.imageKey}.jpg`}
                    alt={inq.tourTitle}
                  />
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <strong>{inq.tourTitle}</strong>
                      <span className={`status-pill ${inq.status === 'Cancelled' ? 'cancelled' : ''}`}>
                        {inq.status}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--ink-soft)', marginTop: '0.2rem' }}>
                      Guest: <strong>{inq.userName}</strong> ({inq.userEmail}) · Starts from{' '}
                      <strong>{inq.baseCityName}</strong> · {inq.travelDate} · {inq.travelers} pax
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)', marginTop: '0.2rem' }}>
                      Ref: {inq.id} · {inq.tierLabel} ·{' '}
                      <strong>
                        {inq.totalPrice !== null && inq.totalPrice !== undefined
                          ? formatINR(inq.totalPrice)
                          : 'Contact for Price'}
                      </strong>
                      {inq.notes ? ` · Note: "${inq.notes}"` : ''}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </main>
    </div>
  );
}

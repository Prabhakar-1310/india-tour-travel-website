import React, { useState, useMemo, useEffect } from 'react';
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
  Database,
  RefreshCw,
} from 'lucide-react';
import { BRAND } from '../config/brand';
import { TOURS, TOUR_CATEGORIES, formatINR } from '../data/tours';
import { getDestinationImage } from '../data/images';
import {
  countPricedTours,
  getSavedTourPrice,
  getSavedAdminPasscode,
  setSavedAdminPasscode,
  verifyAdminPasscode,
  fetchCloudQuotes,
} from '../utils/pricing';
import { getAllBookingsForAdmin } from '../utils/auth';

export default function AdminPage({
  pricingMap,
  syncMode,
  onRefreshPrices,
  onSaveTourPrice,
  onResetAllPrices,
  onBackToSite,
  showToast,
}) {
  const [adminPasscode, setAdminPasscode] = useState(() => getSavedAdminPasscode());
  const [authed, setAuthed] = useState(false);
  const [passInput, setPassInput] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState('pricing');

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [drafts, setDrafts] = useState({});
  const [savingId, setSavingId] = useState(null);
  const [cloudQuotes, setCloudQuotes] = useState(null);

  const isCloud = syncMode === 'vercel-cloud';

  // Restore session passcode on mount once syncMode resolves
  useEffect(() => {
    const saved = getSavedAdminPasscode();
    if (!saved) return;
    verifyAdminPasscode(saved, BRAND.adminPasscode).then((res) => {
      if (res.ok) {
        setAdminPasscode(saved);
        setAuthed(true);
      } else {
        setSavedAdminPasscode('');
        setAdminPasscode('');
        setAuthed(false);
      }
    });
  }, []);

  // Load quotes from cloud when signed in
  useEffect(() => {
    if (!authed || !isCloud || !adminPasscode) {
      setCloudQuotes(null);
      return;
    }
    fetchCloudQuotes(adminPasscode).then((list) => {
      if (Array.isArray(list)) setCloudQuotes(list);
    });
  }, [authed, isCloud, adminPasscode, activeTab]);

  const stats = useMemo(() => countPricedTours(pricingMap, TOURS), [pricingMap]);
  const inquiries = useMemo(() => {
    if (isCloud && Array.isArray(cloudQuotes)) return cloudQuotes;
    return getAllBookingsForAdmin();
  }, [isCloud, cloudQuotes, activeTab, authed]);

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

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const res = await verifyAdminPasscode(passInput, BRAND.adminPasscode);
      if (!res.ok) {
        setAuthError(res.error || 'Incorrect admin passcode.');
        return;
      }
      setSavedAdminPasscode(passInput);
      setAdminPasscode(passInput);
      setAuthed(true);
      setPassInput('');
      showToast(
        res.mode === 'vercel-cloud'
          ? 'Signed in to Vercel Cloud Admin'
          : 'Signed in to Local Admin Portal'
      );
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSignOut = () => {
    setSavedAdminPasscode('');
    setAdminPasscode('');
    setAuthed(false);
    setPassInput('');
    showToast('Signed out of Admin portal');
  };

  const getInputValue = (tourId) => {
    if (tourId in drafts) return drafts[tourId];
    const saved = getSavedTourPrice(pricingMap, tourId);
    return saved !== null ? String(saved) : '';
  };

  const handleSave = async (tour) => {
    const val = getInputValue(tour.id).trim();
    setSavingId(tour.id);
    try {
      const ok = await onSaveTourPrice(
        tour.id,
        val === '' ? null : Number(val),
        adminPasscode
      );
      if (!ok) return;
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
    } finally {
      setSavingId(null);
    }
  };

  const handleClear = async (tour) => {
    setSavingId(tour.id);
    try {
      const ok = await onSaveTourPrice(tour.id, null, adminPasscode);
      if (!ok) return;
      setDrafts((prev) => {
        const next = { ...prev };
        delete next[tour.id];
        return next;
      });
      showToast(`Reset ${tour.title} to Contact for Price`);
    } finally {
      setSavingId(null);
    }
  };

  const handleResetEverything = async () => {
    if (
      window.confirm(
        'Reset ALL tour prices back to blank ("Contact for Price")? This cannot be undone.'
      )
    ) {
      const ok = await onResetAllPrices(adminPasscode);
      if (!ok) return;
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
            <span className={`admin-status-chip ${isCloud ? 'priced' : 'unpriced'}`}>
              <Database size={12} /> {isCloud ? 'Vercel Cloud Sync' : 'Local Browser Mode'}
            </span>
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
              Set or update tour starting prices. Unpriced tours automatically show{' '}
              <strong>Contact for Price</strong>.
            </p>

            {authError && <div className="alert-error">{authError}</div>}

            <form onSubmit={handleLogin}>
              <div className="form-field">
                <label htmlFor="admin-pass">Admin Passcode</label>
                <input
                  id="admin-pass"
                  type="password"
                  autoComplete="current-password"
                  className="form-control"
                  placeholder="Enter admin passcode"
                  required
                  value={passInput}
                  onChange={(e) => setPassInput(e.target.value)}
                />
              </div>
              <button
                type="submit"
                disabled={authLoading}
                className="btn btn-primary btn-lg"
                style={{ width: '100%' }}
              >
                {authLoading ? 'Verifying…' : 'Unlock Admin Dashboard'}
              </button>
            </form>
            <p style={{ fontSize: '0.74rem', color: 'var(--ink-muted)', textAlign: 'center', margin: '0.9rem 0 0' }}>
              {isCloud
                ? 'Prices sync live to all visitors via Vercel Blob (Mumbai bom1). Change ADMIN_PASSCODE anytime in Vercel Settings.'
                : 'Running in local browser mode (offline / local dev).'}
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
            <span
              className={`admin-status-chip ${isCloud ? 'priced' : 'unpriced'}`}
              title={
                isCloud
                  ? 'Changes save directly to Vercel Blob storage and appear on every phone'
                  : 'Local browser storage only'
              }
            >
              <Database size={12} /> {isCloud ? 'Vercel Cloud Sync (Live)' : 'Local Browser Mode'}
            </span>
            {isCloud && (
              <button
                className="btn btn-outline btn-sm"
                onClick={async () => {
                  await onRefreshPrices();
                  showToast('Synced latest live prices');
                }}
              >
                <RefreshCw size={13} /> Refresh
              </button>
            )}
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
            <span className="admin-kpi-sub">
              {isCloud ? 'live on all phones' : 'saved in this browser'}
            </span>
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
            <span className="admin-kpi-sub">
              {isCloud ? 'synced across devices' : 'submitted from site'}
            </span>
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
                const busy = savingId === tour.id;

                return (
                  <div className="admin-single-row" key={tour.id}>
                    <div className="admin-tour-head-left">
                      <img src={getDestinationImage(tour.imageKey)} alt={tour.title} />
                      <div>
                        <div className="admin-tour-title">{tour.title}</div>
                        <div
                          className="admin-tour-meta"
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            flexWrap: 'wrap',
                            marginTop: '0.18rem',
                          }}
                        >
                          <span
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.25rem',
                              color: 'var(--primary)',
                              fontWeight: 700,
                            }}
                          >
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
                        disabled={busy}
                        className={`btn btn-sm ${isDirty ? 'btn-accent' : 'btn-primary'}`}
                        onClick={() => handleSave(tour)}
                      >
                        {busy ? 'Saving…' : 'Save'}
                      </button>

                      {saved !== null && (
                        <button
                          type="button"
                          disabled={busy}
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
                  <img src={getDestinationImage(inq.imageKey)} alt={inq.tourTitle} />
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

import React, { useState, useMemo, useEffect } from 'react';
import {
  MapPin,
  ShieldCheck,
  Route,
  Headphones,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TourCard from './components/TourCard';
import TourDetailModal from './components/TourDetailModal';
import DestinationGuideModal from './components/DestinationGuideModal';
import AuthModal from './components/AuthModal';
import MyTripsModal from './components/MyTripsModal';
import AdminPage from './components/AdminPage';
import Footer from './components/Footer';

import { TOURS, TOUR_CATEGORIES, getTourPrice } from './data/tours';
import { DESTINATIONS } from './data/destinations';
import { getDestinationImage } from './data/images';
import {
  getAllPrices,
  fetchLivePrices,
  saveTourPrice,
  clearAllPrices,
  submitQuoteToCloud,
} from './utils/pricing';
import {
  getCurrentUser,
  registerUser,
  loginUser,
  logoutUser,
  getWishlist,
  toggleWishlistItem,
  getBookings,
  createBooking,
  cancelBooking,
} from './utils/auth';

const TRUST_ITEMS = [
  {
    icon: MapPin,
    title: 'Clear Fixed Starting Cities',
    desc: 'Every tour clearly lists its designated pickup city, airport/station meeting point & transport mode.',
  },
  {
    icon: Route,
    title: 'Detailed Day-by-Day Plans',
    desc: 'Every tour features a clear daily itinerary, darshan notes, sightseeing pace & food recommendations.',
  },
  {
    icon: ShieldCheck,
    title: 'Verified Stays & Private Cabs',
    desc: 'Clean Comfort, Premium & Luxury hotel options paired with vetted chauffeurs and transparent quotes.',
  },
  {
    icon: Headphones,
    title: 'Human Trip Coordinators',
    desc: 'Dedicated local support on WhatsApp and phone across ghats, hills, temples & airport pickups.',
  },
];

export default function App() {
  const [user, setUser] = useState(() => getCurrentUser());
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('recommended');
  const [activeSection, setActiveSection] = useState('packages');

  const [wishlist, setWishlist] = useState(() => getWishlist(getCurrentUser()?.id));
  const [bookings, setBookings] = useState(() => getBookings(getCurrentUser()?.id));
  const [pricingMap, setPricingMap] = useState(() => getAllPrices());
  const [syncMode, setSyncMode] = useState('local');
  const [view, setView] = useState(() =>
    window.location.hash === '#admin' ? 'admin' : 'site'
  );

  const [selectedTour, setSelectedTour] = useState(null);
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [authModal, setAuthModal] = useState(null);
  const [tripsModal, setTripsModal] = useState(null);
  const [toast, setToast] = useState('');

  useEffect(() => {
    setWishlist(getWishlist(user?.id));
    setBookings(getBookings(user?.id));
  }, [user]);

  useEffect(() => {
    const onHash = () => setView(window.location.hash === '#admin' ? 'admin' : 'site');
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const loadPrices = async () => {
    const res = await fetchLivePrices();
    setPricingMap(res.prices);
    setSyncMode(res.mode);
  };

  useEffect(() => {
    loadPrices();
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    window.clearTimeout(window.__safarlyToast);
    window.__safarlyToast = window.setTimeout(() => setToast(''), 3200);
  };

  const openAdmin = () => {
    window.location.hash = 'admin';
    setView('admin');
    window.scrollTo({ top: 0 });
  };

  const backToSite = () => {
    if (window.location.hash === '#admin') {
      window.history.replaceState(null, '', window.location.pathname);
    }
    setView('site');
    window.scrollTo({ top: 0 });
  };

  const handleSaveTourPrice = async (tourId, amount, passcode) => {
    try {
      const next = await saveTourPrice(tourId, amount, { mode: syncMode, passcode });
      if (next !== null) setPricingMap(next);
      return true;
    } catch (err) {
      showToast(err?.message || 'Could not save price.');
      return false;
    }
  };

  const handleResetAllPrices = async (passcode) => {
    try {
      const next = await clearAllPrices({ mode: syncMode, passcode });
      if (next !== null) setPricingMap(next);
      return true;
    } catch (err) {
      showToast(err?.message || 'Could not clear prices.');
      return false;
    }
  };

  const handleNavigate = (sectionId) => {
    setActiveSection(sectionId);
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleToggleSave = (tourId) => {
    const next = toggleWishlistItem(user?.id, tourId);
    setWishlist(next);
    showToast(next.includes(tourId) ? 'Saved to your wishlist' : 'Removed from saved packages');
  };

  const handleLogin = (creds) => {
    const res = loginUser(creds);
    if (res.error) return res;
    setUser(res.user);
    setAuthModal(null);
    showToast(`Welcome back, ${res.user.name.split(' ')[0]}!`);
    return {};
  };

  const handleRegister = (payload) => {
    const res = registerUser(payload);
    if (res.error) return res;
    setUser(res.user);
    setAuthModal(null);
    showToast(`Account created! Welcome, ${res.user.name.split(' ')[0]}.`);
    return {};
  };

  const handleLogout = () => {
    logoutUser();
    setUser(null);
    showToast('Signed out successfully');
  };

  const handleBookTour = (bookingPayload) => {
    const record = createBooking({
      ...bookingPayload,
      userId: user.id,
      userName: user.name,
      userEmail: user.email,
    });
    if (syncMode === 'vercel-cloud') {
      submitQuoteToCloud(record);
    }
    setBookings(getBookings(user.id));
    showToast(`Request ${record.id} saved!`);
    return record;
  };

  const handleCancelBooking = (bookingId) => {
    cancelBooking(bookingId);
    setBookings(getBookings(user?.id));
    showToast('Request cancelled');
  };

  const filteredTours = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = TOURS.filter((tour) => {
      if (selectedCategory !== 'All' && tour.category !== selectedCategory) return false;
      if (q) {
        const hay = `${tour.title} ${tour.startCity} ${tour.route} ${tour.summary} ${tour.region} ${tour.category} ${tour.badge}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => {
        const pa = getTourPrice(a, pricingMap);
        const pb = getTourPrice(b, pricingMap);
        if (pa === null && pb === null) return 0;
        if (pa === null) return 1;
        if (pb === null) return -1;
        return pa - pb;
      });
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => {
        const pa = getTourPrice(a, pricingMap);
        const pb = getTourPrice(b, pricingMap);
        if (pa === null && pb === null) return 0;
        if (pa === null) return 1;
        if (pb === null) return -1;
        return pb - pa;
      });
    } else if (sortBy === 'duration-asc') {
      sorted.sort((a, b) => a.nights - b.nights);
    } else if (sortBy === 'rating') {
      sorted.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
    } else {
      sorted.sort((a, b) => b.reviews - a.reviews);
    }
    return sorted;
  }, [selectedCategory, searchQuery, sortBy, pricingMap]);

  const savedTours = useMemo(
    () => TOURS.filter((t) => wishlist.includes(t.id)),
    [wishlist]
  );

  const relatedToursForDestination = useMemo(() => {
    if (!selectedDestination) return [];
    const nameKey = selectedDestination.name.toLowerCase().split(' ')[0];
    return TOURS.filter(
      (t) =>
        t.destinationId === selectedDestination.id ||
        t.route.toLowerCase().includes(nameKey) ||
        t.title.toLowerCase().includes(nameKey)
    );
  }, [selectedDestination]);

  if (view === 'admin') {
    return (
      <>
        <AdminPage
          pricingMap={pricingMap}
          syncMode={syncMode}
          onRefreshPrices={loadPrices}
          onSaveTourPrice={handleSaveTourPrice}
          onResetAllPrices={handleResetAllPrices}
          onBackToSite={backToSite}
          showToast={showToast}
        />
        {toast && (
          <div className="toast" role="status">
            <CheckCircle2 size={16} color="#4ade80" />
            <span>{toast}</span>
          </div>
        )}
      </>
    );
  }

  return (
    <div>
      <Navbar
        user={user}
        wishlistCount={wishlist.length}
        bookingsCount={bookings.filter((b) => b.status !== 'Cancelled').length}
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenAuth={(mode, notice = '') => setAuthModal({ mode, notice })}
        onOpenTrips={(tab) => setTripsModal(tab)}
        onOpenAdmin={openAdmin}
        onLogout={handleLogout}
      />

      <Hero
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        onExplore={() => handleNavigate('packages')}
        totalTours={TOURS.length}
        totalDestinations={DESTINATIONS.length}
      />

      {/* Tour Packages Section */}
      <section className="section" id="packages">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">Curated India Packages</div>
              <h2 className="section-title">Explore All Tour Packages</h2>
              <p className="section-desc">
                Showing {filteredTours.length} handcrafted itineraries across India — each with its
                designated starting base city and day-by-day plan.
              </p>
            </div>
            {(searchQuery || selectedCategory !== 'All') && (
              <button
                className="btn btn-outline btn-sm"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
              >
                Reset Filters
              </button>
            )}
          </div>

          <div className="filter-bar">
            <div className="cat-pills">
              {TOUR_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  className={`cat-pill ${selectedCategory === cat ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="toggle-controls">
              <select
                aria-label="Sort tours"
                className="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="recommended">Sort: Recommended</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="duration-asc">Duration: Short Trips First</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>

          {filteredTours.length === 0 ? (
            <div className="empty-state">
              <h3>No matching packages found</h3>
              <p>Try clearing your search or choosing another travel style.</p>
              <button
                className="btn btn-primary"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
              >
                Show All {TOURS.length} Tours
              </button>
            </div>
          ) : (
            <div className="tour-grid">
              {filteredTours.map((tour) => (
                <TourCard
                  key={tour.id}
                  tour={tour}
                  pricingMap={pricingMap}
                  isSaved={wishlist.includes(tour.id)}
                  onToggleSave={handleToggleSave}
                  onSelectTour={setSelectedTour}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* "What to Visit" Destination Brief Guides */}
      <section className="section section-alt" id="destinations">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">
                <Sparkles size={12} style={{ verticalAlign: '-2px', marginRight: '4px' }} />
                Destination Travel Guides
              </div>
              <h2 className="section-title">Brief Guide: What to Visit in Every Place</h2>
              <p className="section-desc">
                Tap any city or region to explore top must-visit landmarks, best travel months,
                local food specialties, and practical insider tips.
              </p>
            </div>
          </div>

          <div className="dest-grid">
            {DESTINATIONS.map((dest) => (
              <button
                key={dest.id}
                className="dest-card"
                onClick={() => setSelectedDestination(dest)}
              >
                <div className="dest-img-wrap">
                  <img
                    src={getDestinationImage(dest.imageKey)}
                    alt={dest.name}
                    loading="lazy"
                  />
                  <span className="dest-tag">{dest.category}</span>
                </div>
                <div className="dest-card-body">
                  <h3 className="dest-card-name">{dest.name}</h3>
                  <div className="dest-card-meta">
                    Best: {dest.bestTime} · {dest.idealDuration}
                  </div>
                  <p className="dest-card-text">{dest.tagline}</p>
                  <span className="dest-card-cta">
                    Read what to visit <ArrowRight size={13} />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Trust / Why Us Section */}
      <section className="section" id="why-us">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">Thoughtful Travel Planning</div>
              <h2 className="section-title">Designed for real journeys across India</h2>
            </div>
          </div>

          <div className="trust-grid">
            {TRUST_ITEMS.map(({ icon: Icon, title, desc }) => (
              <div className="trust-card" key={title}>
                <div className="trust-icon">
                  <Icon size={21} />
                </div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer
        onSelectCategory={setSelectedCategory}
        onNavigate={handleNavigate}
        onOpenAdmin={openAdmin}
      />

      {/* Modals */}
      {selectedTour && (
        <TourDetailModal
          tour={selectedTour}
          pricingMap={pricingMap}
          isSaved={wishlist.includes(selectedTour.id)}
          user={user}
          onClose={() => setSelectedTour(null)}
          onToggleSave={handleToggleSave}
          onRequestAuth={(mode, notice) => setAuthModal({ mode, notice })}
          onBookTour={handleBookTour}
        />
      )}

      {selectedDestination && (
        <DestinationGuideModal
          destination={selectedDestination}
          relatedTours={relatedToursForDestination}
          onClose={() => setSelectedDestination(null)}
          onSelectTour={(t) => {
            setSelectedDestination(null);
            setSelectedTour(t);
          }}
        />
      )}

      {authModal && (
        <AuthModal
          initialMode={authModal.mode}
          notice={authModal.notice}
          onClose={() => setAuthModal(null)}
          onLogin={handleLogin}
          onRegister={handleRegister}
        />
      )}

      {tripsModal && (
        <MyTripsModal
          initialTab={tripsModal}
          user={user}
          bookings={bookings}
          savedTours={savedTours}
          onClose={() => setTripsModal(null)}
          onCancelBooking={handleCancelBooking}
          onToggleSave={handleToggleSave}
          onSelectTour={(t) => {
            setTripsModal(null);
            setSelectedTour(t);
          }}
          onOpenAuth={(mode) => {
            setTripsModal(null);
            setAuthModal({ mode });
          }}
        />
      )}

      {toast && (
        <div className="toast" role="status">
          <CheckCircle2 size={16} color="#4ade80" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

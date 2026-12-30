import React, { useState } from 'react';
import { X, Calendar, MapPin, Trash2, Heart } from 'lucide-react';
import { formatINR } from '../data/tours';
import { DESTINATION_IMAGES } from '../data/images';

export default function MyTripsModal({
  initialTab = 'bookings',
  user,
  bookings,
  savedTours,
  onClose,
  onCancelBooking,
  onToggleSave,
  onSelectTour,
  onOpenAuth,
}) {
  const [tab, setTab] = useState(initialTab);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-panel medium"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        style={{ padding: '1.75rem 2rem 2rem' }}
      >
        <button
          className="modal-close"
          onClick={onClose}
          aria-label="Close"
          style={{ position: 'absolute', top: '1rem', right: '1rem' }}
        >
          <X size={18} />
        </button>

        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.1rem', margin: '0 0 0.25rem' }}>
          {user ? `${user.name.split(' ')[0]}’s Travel Planner` : 'Saved Packages & Trips'}
        </h2>
        <p style={{ margin: '0 0 1.1rem', fontSize: '0.88rem', color: 'var(--ink-soft)' }}>
          Track your requested departures and bookmarked India itineraries.
        </p>

        <div className="detail-tabs">
          <button
            className={`detail-tab ${tab === 'bookings' ? 'active' : ''}`}
            onClick={() => setTab('bookings')}
          >
            My Trip Requests ({bookings.length})
          </button>
          <button
            className={`detail-tab ${tab === 'saved' ? 'active' : ''}`}
            onClick={() => setTab('saved')}
          >
            Saved Packages ({savedTours.length})
          </button>
        </div>

        {tab === 'bookings' && (
          <div>
            {!user ? (
              <div className="empty-state">
                <h3>Sign in to see your trips</h3>
                <p>Create an account or log in to manage tour requests from your base city.</p>
                <button className="btn btn-primary" onClick={() => onOpenAuth('login')}>
                  Login / Create Account
                </button>
              </div>
            ) : bookings.length === 0 ? (
              <div className="empty-state">
                <h3>No trip requests yet</h3>
                <p>Open any tour package, pick your base city and dates, and request a booking.</p>
                <button className="btn btn-outline" onClick={onClose}>
                  Explore Packages
                </button>
              </div>
            ) : (
              bookings.map((bk) => (
                <div className="trip-card" key={bk.id}>
                  <img
                    src={DESTINATION_IMAGES[bk.imageKey] || `/images/${bk.imageKey}.jpg`}
                    alt={bk.tourTitle}
                  />
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <strong style={{ fontSize: '0.96rem' }}>{bk.tourTitle}</strong>
                      <span className={`status-pill ${bk.status === 'Cancelled' ? 'cancelled' : ''}`}>
                        {bk.status}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--ink-soft)', marginTop: '0.25rem', display: 'flex', gap: '0.9rem', flexWrap: 'wrap' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                        <MapPin size={12} /> From {bk.baseCityName} ({bk.transportMode})
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                        <Calendar size={12} /> {bk.travelDate} · {bk.travelers} pax
                      </span>
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)', marginTop: '0.2rem' }}>
                      Ref: {bk.id} · {bk.tierLabel} ·{' '}
                      <strong>
                        {bk.totalPrice !== null && bk.totalPrice !== undefined
                          ? formatINR(bk.totalPrice)
                          : 'Contact for Price'}
                      </strong>
                    </div>
                  </div>
                  {bk.status !== 'Cancelled' && (
                    <button
                      className="btn btn-outline btn-sm"
                      onClick={() => onCancelBooking(bk.id)}
                      style={{ color: 'var(--danger)' }}
                    >
                      <Trash2 size={13} /> Cancel
                    </button>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {tab === 'saved' && (
          <div>
            {savedTours.length === 0 ? (
              <div className="empty-state">
                <Heart size={28} color="var(--ink-muted)" />
                <h3>No saved packages</h3>
                <p>Tap the heart icon on any tour to bookmark it for later comparison.</p>
                <button className="btn btn-outline" onClick={onClose}>
                  Browse Tours
                </button>
              </div>
            ) : (
              savedTours.map((tour) => (
                <div className="trip-card" key={tour.id}>
                  <img
                    src={DESTINATION_IMAGES[tour.imageKey] || `/images/${tour.imageKey}.jpg`}
                    alt={tour.title}
                  />
                  <div>
                    <strong style={{ fontSize: '0.96rem' }}>{tour.title}</strong>
                    <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)', marginTop: '0.2rem' }}>
                      {tour.duration} · {tour.route}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.45rem' }}>
                    <button className="btn btn-primary btn-sm" onClick={() => onSelectTour(tour)}>
                      View
                    </button>
                    <button
                      className="icon-btn"
                      aria-label="Remove saved"
                      onClick={() => onToggleSave(tour.id)}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}

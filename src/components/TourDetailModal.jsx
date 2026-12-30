import React, { useState, useMemo } from 'react';
import {
  X,
  Clock,
  MapPin,
  Star,
  CheckCircle2,
  Heart,
  Sparkles,
  Utensils,
  Lightbulb,
  Navigation,
  PhoneCall,
} from 'lucide-react';
import { BRAND } from '../config/brand';
import { getTourPrice, formatINR } from '../data/tours';
import { getDestinationById } from '../data/destinations';
import { DESTINATION_IMAGES } from '../data/images';

const TIERS = [
  { id: 'comfort', label: 'Comfort (3★ Hotels)', multiplier: 1 },
  { id: 'premium', label: 'Premium (4★ Boutique)', multiplier: 1.28 },
  { id: 'luxury', label: 'Luxury (5★ / Heritage)', multiplier: 1.65 },
];

export default function TourDetailModal({
  tour,
  pricingMap,
  isSaved,
  user,
  onClose,
  onToggleSave,
  onRequestAuth,
  onBookTour,
}) {
  const [tab, setTab] = useState('itinerary');
  const [travelDate, setTravelDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 14);
    return d.toISOString().split('T')[0];
  });
  const [travelers, setTravelers] = useState(2);
  const [tierId, setTierId] = useState('comfort');
  const [notes, setNotes] = useState('');
  const [confirmed, setConfirmed] = useState(null);

  const destination = getDestinationById(tour.destinationId);
  const basePrice = getTourPrice(tour, pricingMap);
  const tier = TIERS.find((t) => t.id === tierId) || TIERS[0];
  const hasPrice = basePrice !== null;

  const pricing = useMemo(() => {
    if (!hasPrice) return null;
    const perPerson = Math.round((basePrice * tier.multiplier) / 100) * 100;
    const subtotal = perPerson * travelers;
    const taxes = Math.round(subtotal * 0.05);
    return { perPerson, subtotal, taxes, total: subtotal + taxes };
  }, [hasPrice, basePrice, tier.multiplier, travelers]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!user) {
      onRequestAuth(
        'login',
        hasPrice
          ? 'Sign in or create an account to confirm your trip request.'
          : 'Sign in or create an account to request a custom price quote.'
      );
      return;
    }
    const record = onBookTour({
      tourId: tour.id,
      tourTitle: tour.title,
      imageKey: tour.imageKey,
      duration: tour.duration,
      baseCityName: tour.startCity,
      transportMode: tour.startMode,
      travelDate,
      travelers,
      tierLabel: tier.label,
      totalPrice: pricing ? pricing.total : null,
      notes,
    });
    setConfirmed(record);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <button className="modal-close" onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>

        <div className="modal-hero">
          <img
            src={DESTINATION_IMAGES[tour.imageKey] || `/images/${tour.imageKey}.jpg`}
            alt={tour.title}
          />
          <div className="modal-hero-scrim">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
              <span className="day-pill" style={{ background: 'var(--accent)' }}>
                {tour.category}
              </span>
              <span style={{ fontSize: '0.82rem', opacity: 0.92 }}>
                Starts from {tour.startCity}
              </span>
            </div>
            <h2 className="modal-hero-title">{tour.title}</h2>
            <div className="modal-hero-meta">
              <span>
                <Clock size={14} /> {tour.duration}
              </span>
              <span>
                <MapPin size={14} /> {tour.route}
              </span>
              <span>
                <Star size={14} fill="#f5b942" color="#f5b942" /> {tour.rating} ({tour.reviews} reviews)
              </span>
            </div>
          </div>
        </div>

        <div className="detail-grid">
          {/* LEFT: Tabs (Itinerary, What to Visit, Inclusions) */}
          <div>
            <p style={{ marginTop: 0, color: 'var(--ink-soft)', fontSize: '0.95rem' }}>
              {tour.summary}
            </p>

            <div className="detail-tabs">
              <button
                className={`detail-tab ${tab === 'itinerary' ? 'active' : ''}`}
                onClick={() => setTab('itinerary')}
              >
                Day-by-Day Itinerary ({tour.itinerary.length} Days)
              </button>
              <button
                className={`detail-tab ${tab === 'places' ? 'active' : ''}`}
                onClick={() => setTab('places')}
              >
                What to Visit
              </button>
              <button
                className={`detail-tab ${tab === 'inclusions' ? 'active' : ''}`}
                onClick={() => setTab('inclusions')}
              >
                Inclusions &amp; Start Point
              </button>
            </div>

            {tab === 'itinerary' && (
              <>
                <h3 style={{ margin: '0 0 0.7rem', fontSize: '1.05rem' }}>Tour Highlights</h3>
                <ul className="highlights-list">
                  {tour.highlights.map((h) => (
                    <li key={h}>
                      <CheckCircle2 size={16} />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="timeline">
                  {tour.itinerary.map((day) => (
                    <div className="timeline-day" key={day.day}>
                      <div className="timeline-day-head">
                        <span className="day-pill">Day {day.day}</span>
                        <span className="timeline-day-title">{day.title}</span>
                      </div>
                      <ul className="timeline-activities">
                        {day.activities.map((act, idx) => (
                          <li key={idx}>{act}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </>
            )}

            {tab === 'places' && destination && (
              <div>
                <p style={{ color: 'var(--ink-soft)', marginTop: 0, fontSize: '0.92rem' }}>
                  {destination.brief}
                </p>
                <div className="place-list" style={{ marginBottom: '1.15rem' }}>
                  {destination.mustVisit.map((place) => (
                    <div className="place-item" key={place.name}>
                      <div className="place-item-name">
                        <Sparkles size={14} /> {place.name}
                      </div>
                      <p className="place-item-desc">{place.desc}</p>
                    </div>
                  ))}
                </div>
                <div className="inc-exc-grid">
                  <div className="inc-box">
                    <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <Utensils size={14} color="var(--accent)" /> Local Food to Try
                    </h4>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--ink-soft)' }}>
                      {destination.localFood}
                    </p>
                  </div>
                  <div className="inc-box">
                    <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <Lightbulb size={14} color="var(--gold)" /> Insider Tip
                    </h4>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--ink-soft)' }}>
                      {destination.tip}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {tab === 'inclusions' && (
              <div>
                <div
                  style={{
                    background: 'var(--primary-soft)',
                    padding: '0.95rem 1.1rem',
                    borderRadius: 'var(--radius-md)',
                    marginBottom: '1rem',
                    color: 'var(--primary)',
                    fontSize: '0.88rem',
                  }}
                >
                  <strong style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Navigation size={15} /> Tour Starts From {tour.startCity} · {tour.startMode}
                  </strong>
                  <div style={{ marginTop: '0.25rem', opacity: 0.92 }}>{tour.startNote}</div>
                </div>

                <div className="inc-exc-grid">
                  <div className="inc-box">
                    <h4 style={{ color: 'var(--success)' }}>Included in Package</h4>
                    <ul>
                      {tour.inclusions.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="inc-box">
                    <h4 style={{ color: 'var(--danger)' }}>Not Included</h4>
                    <ul>
                      {tour.exclusions.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT: Sticky Booking / Quote Request Form */}
          <div>
            <div className="booking-card">
              <div className="booking-price-row">
                <div>
                  <span className="price-from">Starts from {tour.startCity}</span>
                  {pricing ? (
                    <>
                      <span className="booking-price-big">{formatINR(pricing.perPerson)}</span>
                      <span className="price-unit"> / person</span>
                    </>
                  ) : (
                    <div className="contact-price-big">
                      <PhoneCall size={18} /> Contact for Price
                    </div>
                  )}
                </div>
                <button
                  className={`wish-btn ${isSaved ? 'saved' : ''}`}
                  style={{ position: 'static' }}
                  aria-label="Save package"
                  onClick={() => onToggleSave(tour.id)}
                >
                  <Heart size={16} fill={isSaved ? 'currentColor' : 'none'} />
                </button>
              </div>

              <div
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '0.68rem 0.85rem',
                  marginBottom: '0.9rem',
                  fontSize: '0.82rem',
                  color: 'var(--ink-soft)',
                }}
              >
                <div style={{ fontWeight: 700, color: 'var(--ink)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <MapPin size={13} color="var(--accent)" /> Base City: {tour.startCity}
                </div>
                <div style={{ marginTop: '0.2rem', fontSize: '0.78rem' }}>{tour.startNote}</div>
              </div>

              {confirmed ? (
                <div className="alert-success">
                  <strong style={{ display: 'block', marginBottom: '0.35rem' }}>
                    {confirmed.totalPrice !== null ? 'Trip Request Saved!' : 'Quote Request Saved!'} ({confirmed.id})
                  </strong>
                  <div>
                    {confirmed.travelers} traveler(s) starting from{' '}
                    <strong>{confirmed.baseCityName}</strong> on {confirmed.travelDate}.
                  </div>
                  <div style={{ marginTop: '0.5rem', fontWeight: 700 }}>
                    {confirmed.totalPrice !== null
                      ? `Estimated Total: ${formatINR(confirmed.totalPrice)}`
                      : `Our team will contact you with the best price (${BRAND.supportPhone}).`}
                  </div>
                  <button
                    className="btn btn-primary btn-sm"
                    style={{ marginTop: '0.9rem', width: '100%' }}
                    onClick={() => setConfirmed(null)}
                  >
                    Modify / Request Another Date
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="form-row-2col">
                    <div className="form-field">
                      <label htmlFor="bk-date">Travel Date</label>
                      <input
                        id="bk-date"
                        type="date"
                        className="form-control"
                        required
                        value={travelDate}
                        onChange={(e) => setTravelDate(e.target.value)}
                      />
                    </div>
                    <div className="form-field">
                      <label htmlFor="bk-pax">Travelers</label>
                      <input
                        id="bk-pax"
                        type="number"
                        min={1}
                        max={20}
                        className="form-control"
                        value={travelers}
                        onChange={(e) => setTravelers(Math.max(1, Number(e.target.value) || 1))}
                      />
                    </div>
                  </div>

                  <div className="form-field">
                    <label htmlFor="bk-tier">Hotel Category</label>
                    <select
                      id="bk-tier"
                      className="form-control"
                      value={tierId}
                      onChange={(e) => setTierId(e.target.value)}
                    >
                      {TIERS.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-field">
                    <label htmlFor="bk-notes">Special Requests (Optional)</label>
                    <textarea
                      id="bk-notes"
                      rows={2}
                      className="form-control"
                      placeholder="Senior-friendly pace, vegetarian meals, airport pickup…"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                    />
                  </div>

                  {pricing ? (
                    <div className="booking-total-box">
                      <div className="booking-total-line">
                        <span>
                          {formatINR(pricing.perPerson)} × {travelers} traveler(s)
                        </span>
                        <span>{formatINR(pricing.subtotal)}</span>
                      </div>
                      <div className="booking-total-line">
                        <span>Estimated GST (5%)</span>
                        <span>{formatINR(pricing.taxes)}</span>
                      </div>
                      <div className="booking-total-line grand">
                        <span>Total Estimate</span>
                        <span>{formatINR(pricing.total)}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="contact-quote-box">
                      <strong>Pricing tailored to your dates &amp; group</strong>
                      <div>
                        Call/WhatsApp <span>{BRAND.supportPhone}</span> or submit your request
                        below for a custom quotation.
                      </div>
                    </div>
                  )}

                  <button type="submit" className="btn btn-accent btn-lg" style={{ width: '100%' }}>
                    {user
                      ? pricing
                        ? 'Request Booking'
                        : 'Request Price Quote'
                      : pricing
                      ? 'Login to Book Trip'
                      : 'Login to Request Quote'}
                  </button>
                  <p
                    style={{
                      fontSize: '0.74rem',
                      color: 'var(--ink-muted)',
                      textAlign: 'center',
                      margin: '0.6rem 0 0',
                    }}
                  >
                    No payment charged now. Our trip specialist confirms availability.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

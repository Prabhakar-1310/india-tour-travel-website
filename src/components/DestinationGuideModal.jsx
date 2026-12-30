import React from 'react';
import { X, Calendar, Clock, Utensils, Lightbulb, Sparkles, ArrowRight } from 'lucide-react';
import { DESTINATION_IMAGES } from '../data/images';

export default function DestinationGuideModal({
  destination,
  relatedTours,
  onClose,
  onSelectTour,
}) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-panel medium"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <button className="modal-close" onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>

        <div className="modal-hero" style={{ height: '240px' }}>
          <img
            src={DESTINATION_IMAGES[destination.imageKey] || `/images/${destination.imageKey}.jpg`}
            alt={destination.name}
          />
          <div className="modal-hero-scrim">
            <span className="day-pill" style={{ background: 'var(--accent)', width: 'fit-content' }}>
              {destination.category} · {destination.state}
            </span>
            <h2 className="modal-hero-title">{destination.name}</h2>
            <div className="modal-hero-meta">
              <span>
                <Calendar size={14} /> Best Time: {destination.bestTime}
              </span>
              <span>
                <Clock size={14} /> Ideal Stay: {destination.idealDuration}
              </span>
            </div>
          </div>
        </div>

        <div style={{ padding: '1.65rem 2rem 2rem' }}>
          <p style={{ marginTop: 0, color: 'var(--ink-soft)', fontSize: '0.96rem' }}>
            {destination.brief}
          </p>

          <h3 style={{ margin: '1.3rem 0 0.75rem', fontSize: '1.08rem' }}>
            What to Visit in {destination.name}
          </h3>
          <div className="place-list">
            {destination.mustVisit.map((place) => (
              <div className="place-item" key={place.name}>
                <div className="place-item-name">
                  <Sparkles size={14} /> {place.name}
                </div>
                <p className="place-item-desc">{place.desc}</p>
              </div>
            ))}
          </div>

          <div className="inc-exc-grid" style={{ marginTop: '1.2rem' }}>
            <div className="inc-box">
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Utensils size={14} color="var(--accent)" /> What to Eat
              </h4>
              <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--ink-soft)' }}>
                {destination.localFood}
              </p>
            </div>
            <div className="inc-box">
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Lightbulb size={14} color="var(--gold)" /> Travel Tip
              </h4>
              <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--ink-soft)' }}>
                {destination.tip}
              </p>
            </div>
          </div>

          {relatedTours.length > 0 && (
            <div style={{ marginTop: '1.6rem' }}>
              <h3 style={{ margin: '0 0 0.75rem', fontSize: '1.05rem' }}>
                Available Packages Covering {destination.name}
              </h3>
              <div style={{ display: 'grid', gap: '0.65rem' }}>
                {relatedTours.map((t) => (
                  <div
                    key={t.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '1rem',
                      padding: '0.8rem 1rem',
                      border: '1px solid var(--border)',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--bg)',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{t.title}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                        {t.duration} · {t.route}
                      </div>
                    </div>
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => onSelectTour(t)}
                    >
                      Itinerary <ArrowRight size={13} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

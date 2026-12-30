import React from 'react';
import { Heart, Clock, Star, MapPin, Plane, Train, Car, PhoneCall } from 'lucide-react';
import { getTourPrice, formatINR } from '../data/tours';
import { DESTINATION_IMAGES } from '../data/images';

function modeIcon(mode = '') {
  const m = mode.toLowerCase();
  if (m.includes('flight') || m.includes('airport')) return <Plane size={13} />;
  if (m.includes('train') || m.includes('rail') || m.includes('vande')) return <Train size={13} />;
  return <Car size={13} />;
}

export default function TourCard({
  tour,
  pricingMap,
  isSaved,
  onToggleSave,
  onSelectTour,
}) {
  const price = getTourPrice(tour, pricingMap);
  const imageSrc = DESTINATION_IMAGES[tour.imageKey] || `/images/${tour.imageKey}.jpg`;

  return (
    <article className="tour-card">
      <div className="tour-media" onClick={() => onSelectTour(tour)} style={{ cursor: 'pointer' }}>
        <img src={imageSrc} alt={tour.title} loading="lazy" />
        <span className="tour-badge available">{tour.badge}</span>
        <button
          className={`wish-btn ${isSaved ? 'saved' : ''}`}
          aria-label={isSaved ? 'Remove from saved' : 'Save package'}
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave(tour.id);
          }}
        >
          <Heart size={16} fill={isSaved ? 'currentColor' : 'none'} />
        </button>
        <span className="tour-duration-pill">
          <Clock size={12} /> {tour.duration}
        </span>
      </div>

      <div className="tour-body">
        <div className="tour-meta-top">
          <span className="tour-cat">{tour.category}</span>
          <span className="tour-rating">
            <Star size={13} /> {tour.rating} <span>({tour.reviews})</span>
          </span>
        </div>

        <h3
          className="tour-title"
          onClick={() => onSelectTour(tour)}
          style={{ cursor: 'pointer' }}
        >
          {tour.title}
        </h3>

        <div className="tour-route">
          <MapPin size={13} />
          <span>{tour.route}</span>
        </div>

        <p className="tour-summary">{tour.summary}</p>

        <div className="departure-strip">
          {modeIcon(tour.startMode)}
          <span>
            Starts from {tour.startCity} · {tour.startMode}
          </span>
        </div>

        <div className="tour-footer">
          <div>
            {price !== null ? (
              <>
                <span className="price-from">Starting price</span>
                <span className="price-val">{formatINR(price)}</span>{' '}
                <span className="price-unit">/ person</span>
              </>
            ) : (
              <>
                <span className="price-from">Package quote</span>
                <span className="contact-price-label">
                  <PhoneCall size={13} /> Contact for Price
                </span>
              </>
            )}
          </div>
          <button
            className="btn btn-primary btn-sm"
            onClick={() => onSelectTour(tour)}
          >
            View Itinerary
          </button>
        </div>
      </div>
    </article>
  );
}

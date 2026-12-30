import React from 'react';
import { Search, Compass, Sparkles } from 'lucide-react';
import { BRAND } from '../config/brand';
import { TOUR_CATEGORIES } from '../data/tours';
import { DESTINATION_IMAGES, getDestinationImage } from '../data/images';

export default function Hero({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  onExplore,
  totalTours,
  totalDestinations,
}) {
  return (
    <section className="hero" id="top">
      <img
        src={DESTINATION_IMAGES.varanasi || getDestinationImage('varanasi')}
        alt="Sunrise over the sacred ghats of Varanasi along the Ganga"
        className="hero-bg"
      />
      <div className="hero-overlay" />

      <div className="container hero-content">
        <div className="hero-eyebrow">
          <Sparkles size={13} />
          Curated India Tours · Fixed Starting Cities
        </div>

        <h1 className="hero-title">
          Discover sacred cities, misty hills &amp; <em>timeless India</em>
        </h1>

        <p className="hero-sub">
          {BRAND.subtitle} Every tour includes a designated starting city, detailed day-by-day
          itinerary, and curated local sightseeing briefs.
        </p>

        <form
          className="search-dock search-dock-compact"
          onSubmit={(e) => {
            e.preventDefault();
            onExplore();
          }}
        >
          <div className="dock-field">
            <Search size={19} />
            <div className="dock-field-body">
              <label htmlFor="hero-search" className="dock-label">
                Where do you want to visit?
              </label>
              <input
                id="hero-search"
                type="text"
                className="dock-input"
                placeholder="Varanasi, Ayodhya, Puri, Kerala, Coorg, Agra…"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
              />
            </div>
          </div>

          <div className="dock-field">
            <Compass size={19} />
            <div className="dock-field-body">
              <label htmlFor="hero-cat" className="dock-label">
                Travel Style
              </label>
              <select
                id="hero-cat"
                className="dock-select"
                value={selectedCategory}
                onChange={(e) => onCategoryChange(e.target.value)}
              >
                {TOUR_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === 'All' ? 'All Experiences' : cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button type="submit" className="btn btn-accent btn-lg">
            Explore Tours
          </button>
        </form>

        <div className="hero-stats">
          <div className="hero-stat">
            <strong>{totalTours}</strong>
            curated tour packages
          </div>
          <div className="hero-stat">
            <strong>{totalDestinations}+</strong>
            “what to visit” guides
          </div>
          <div className="hero-stat">
            <strong>4.9 ★</strong>
            average guest rating
          </div>
        </div>
      </div>
    </section>
  );
}

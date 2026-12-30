/**
 * Admin-managed tour pricing store (persisted in localStorage).
 *
 * Each tour has one fixed starting base city and one admin-set base price (₹ per person).
 * By default, NO prices are set — the website shows "Contact for Price"
 * until the admin sets a price for that tour in the Admin Pricing Portal.
 *
 * Data shape:
 * {
 *   [tourId]: number // Comfort (3★) base price per person in INR
 * }
 */
const PRICING_KEY = 'safarly_admin_pricing_v2';
const ADMIN_SESSION_KEY = 'safarly_admin_session_v1';

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota issues
  }
}

export function getAllPrices() {
  return readJSON(PRICING_KEY, {});
}

export function getSavedTourPrice(pricingMap, tourId) {
  const val = pricingMap?.[tourId];
  return typeof val === 'number' && Number.isFinite(val) && val > 0 ? val : null;
}

export function setTourPrice(tourId, amount) {
  const all = getAllPrices();
  const next = { ...all };
  const numeric = Number(amount);
  if (!amount || !Number.isFinite(numeric) || numeric <= 0) {
    delete next[tourId];
  } else {
    next[tourId] = Math.round(numeric);
  }
  writeJSON(PRICING_KEY, next);
  return next;
}

export function clearAllPrices() {
  localStorage.removeItem(PRICING_KEY);
  return {};
}

export function countPricedTours(pricingMap, tours) {
  let priced = 0;
  for (const tour of tours) {
    if (getSavedTourPrice(pricingMap, tour.id) !== null) {
      priced += 1;
    }
  }
  return { priced, total: tours.length };
}

export function isAdminAuthenticated() {
  return readJSON(ADMIN_SESSION_KEY, false) === true;
}

export function setAdminAuthenticated(flag) {
  writeJSON(ADMIN_SESSION_KEY, Boolean(flag));
}

/**
 * Live Tour Pricing & Quote Store — Vercel Blob Cloud API (/api/prices, /api/quotes)
 * with graceful localStorage fallback when running offline / plain local `vite dev`.
 *
 * When deployed on Vercel:
 *   - Every visitor loads live prices from `/api/prices` (stored in private Vercel Blob in bom1 Mumbai).
 *   - Admin passcode is verified server-side against `ADMIN_PASSCODE` env var.
 *   - Quote requests are persisted in `/api/quotes` so all submissions show up in `#admin`.
 */
const PRICING_KEY = 'safarly_admin_pricing_v2';
const ADMIN_SESSION_KEY = 'safarly_admin_passcode_session_v1';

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

/**
 * Fetch live prices from Vercel Cloud API.
 * Returns { prices, mode: 'vercel-cloud' | 'local' }.
 */
export async function fetchLivePrices() {
  try {
    const res = await fetch('/api/prices', { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) throw new Error('Non-JSON response');
    const data = await res.json();
    if (data && data.prices && typeof data.prices === 'object') {
      return { prices: data.prices, mode: data.mode || 'vercel-cloud' };
    }
  } catch {
    // Plain local vite dev (no serverless /api) falls back cleanly
  }
  return { prices: readJSON(PRICING_KEY, {}), mode: 'local' };
}

/**
 * Verify admin passcode against Vercel server-side secret.
 */
export async function verifyAdminPasscode(passcode, demoPasscode = 'admin123') {
  try {
    const res = await fetch('/api/admin-verify', {
      method: 'POST',
      headers: { 'x-admin-passcode': passcode },
    });
    const contentType = res.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      const data = await res.json();
      if (res.ok && data?.ok) {
        return { ok: true, mode: 'vercel-cloud' };
      }
      return { ok: false, error: data?.error || 'Incorrect admin passcode.', mode: 'vercel-cloud' };
    }
  } catch {
    // fallback only when /api is unavailable locally
  }
  if (passcode === demoPasscode) {
    return { ok: true, mode: 'local' };
  }
  return { ok: false, error: `Incorrect passcode. Local demo passcode is "${demoPasscode}".`, mode: 'local' };
}

/**
 * Save or clear a tour's price (uses Vercel Cloud API when available).
 */
export async function saveTourPrice(tourId, amount, { mode = 'local', passcode = '' } = {}) {
  const numeric = Number(amount);
  const valid = amount !== null && amount !== '' && Number.isFinite(numeric) && numeric > 0;

  if (mode === 'vercel-cloud') {
    const res = await fetch('/api/prices', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-passcode': passcode,
      },
      body: JSON.stringify(
        valid
          ? { action: 'set', tourId, price: Math.round(numeric) }
          : { action: 'clear', tourId }
      ),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data?.error || 'Failed to save price to cloud storage.');
    }
    return data.prices;
  }

  const all = readJSON(PRICING_KEY, {});
  const next = { ...all };
  if (!valid) {
    delete next[tourId];
  } else {
    next[tourId] = Math.round(numeric);
  }
  writeJSON(PRICING_KEY, next);
  return next;
}

export async function clearAllPrices({ mode = 'local', passcode = '' } = {}) {
  if (mode === 'vercel-cloud') {
    const res = await fetch('/api/prices', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-passcode': passcode,
      },
      body: JSON.stringify({ action: 'clearAll' }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data?.error || 'Failed to clear cloud prices.');
    }
    return data.prices;
  }

  localStorage.removeItem(PRICING_KEY);
  return {};
}

export async function submitQuoteToCloud(record) {
  try {
    const res = await fetch('/api/quotes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(record),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data?.quote || null;
  } catch {
    return null;
  }
}

export async function fetchCloudQuotes(passcode) {
  try {
    const res = await fetch('/api/quotes', {
      headers: { 'x-admin-passcode': passcode },
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const data = await res.json();
    return Array.isArray(data?.quotes) ? data.quotes : null;
  } catch {
    return null;
  }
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

export function getSavedAdminPasscode() {
  try {
    return sessionStorage.getItem(ADMIN_SESSION_KEY) || '';
  } catch {
    return '';
  }
}

export function setSavedAdminPasscode(passcode) {
  try {
    if (passcode) {
      sessionStorage.setItem(ADMIN_SESSION_KEY, passcode);
    } else {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
    }
  } catch {
    // ignore
  }
}

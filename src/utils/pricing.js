/**
 * Live Tour Pricing Store — Cloud Firestore (real-time) with localStorage fallback.
 *
 * When Firebase env vars (VITE_FIREBASE_*) are configured:
 *   - All visitors subscribe to `tourPrices/{tourId}` in real time via onSnapshot.
 *   - Admin writes require Firebase Authentication with an admin document at `admins/{uid}`.
 *
 * When Firebase is not yet configured:
 *   - Falls back cleanly to browser localStorage so the app stays usable immediately.
 *
 * Data shape:
 * {
 *   [tourId]: number // Comfort (3★) base price per person in INR
 * }
 */
import {
  collection,
  doc,
  onSnapshot,
  setDoc,
  deleteDoc,
  writeBatch,
  serverTimestamp,
} from 'firebase/firestore';
import { db, auth, isFirebaseConfigured } from '../config/firebase';

const PRICING_KEY = 'safarly_admin_pricing_v2';
const ADMIN_SESSION_KEY = 'safarly_admin_session_v1';
const COLLECTION_NAME = 'tourPrices';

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
  if (isFirebaseConfigured) return {};
  return readJSON(PRICING_KEY, {});
}

export function getSavedTourPrice(pricingMap, tourId) {
  const val = pricingMap?.[tourId];
  return typeof val === 'number' && Number.isFinite(val) && val > 0 ? val : null;
}

/**
 * Subscribe to real-time tour price updates.
 * Returns an unsubscribe function.
 */
export function subscribeToPrices(onUpdate, onError) {
  if (!isFirebaseConfigured || !db) {
    onUpdate(readJSON(PRICING_KEY, {}));
    return () => {};
  }

  return onSnapshot(
    collection(db, COLLECTION_NAME),
    (snapshot) => {
      const next = {};
      snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        if (typeof data?.price === 'number' && Number.isFinite(data.price) && data.price > 0) {
          next[docSnap.id] = data.price;
        }
      });
      onUpdate(next);
    },
    (err) => {
      if (onError) onError(err);
    }
  );
}

/**
 * Save or clear a tour's base price.
 * Returns the updated local map when running in localStorage mode;
 * in Firestore mode, onSnapshot updates all connected clients automatically.
 */
export async function saveTourPrice(tourId, amount) {
  const numeric = Number(amount);
  const valid = amount !== null && amount !== '' && Number.isFinite(numeric) && numeric > 0;

  if (isFirebaseConfigured && db) {
    const ref = doc(db, COLLECTION_NAME, tourId);
    if (!valid) {
      await deleteDoc(ref);
    } else {
      await setDoc(ref, {
        price: Math.round(numeric),
        updatedAt: serverTimestamp(),
        updatedBy: auth?.currentUser?.uid || 'admin',
      });
    }
    return null; // onSnapshot will deliver fresh state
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

export async function clearAllPrices(tourIds = []) {
  if (isFirebaseConfigured && db) {
    const batch = writeBatch(db);
    tourIds.forEach((id) => {
      batch.delete(doc(db, COLLECTION_NAME, id));
    });
    await batch.commit();
    return null;
  }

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

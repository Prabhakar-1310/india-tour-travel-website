/**
 * Client-side account, wishlist, and booking persistence helpers.
 * Uses localStorage so users can immediately sign up, log in, save tours, and book trips.
 * Structured cleanly so it can be swapped for a real REST/Firebase/Supabase backend later.
 */
const USERS_KEY = 'safarly_users_v1';
const SESSION_KEY = 'safarly_session_v1';
const BOOKINGS_KEY = 'safarly_bookings_v1';
const WISHLIST_KEY = 'safarly_wishlist_v1';

const DEMO_USER = {
  id: 'demo-user-1',
  name: 'Aarav Sharma',
  email: 'demo@safarly.in',
  password: 'Password123',
  baseCity: 'bangalore',
  phone: '+91 98450 11223',
  createdAt: '2026-01-15T09:00:00Z',
};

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

export function getUsers() {
  const users = readJSON(USERS_KEY, []);
  if (!users.some((u) => u.email === DEMO_USER.email)) {
    const seeded = [DEMO_USER, ...users];
    writeJSON(USERS_KEY, seeded);
    return seeded;
  }
  return users;
}

export function getCurrentUser() {
  return readJSON(SESSION_KEY, null);
}

export function registerUser({ name, email, password, baseCity, phone = '' }) {
  const normalized = email.trim().toLowerCase();
  const users = getUsers();
  if (users.some((u) => u.email.toLowerCase() === normalized)) {
    return { error: 'An account with this email already exists. Please sign in.' };
  }
  const newUser = {
    id: `usr-${Date.now()}`,
    name: name.trim(),
    email: normalized,
    password,
    baseCity: baseCity || 'bangalore',
    phone: phone.trim(),
    createdAt: new Date().toISOString(),
  };
  writeJSON(USERS_KEY, [newUser, ...users]);
  const safeUser = { ...newUser };
  delete safeUser.password;
  writeJSON(SESSION_KEY, safeUser);
  return { user: safeUser };
}

export function loginUser({ email, password }) {
  const normalized = email.trim().toLowerCase();
  const users = getUsers();
  const match = users.find(
    (u) => u.email.toLowerCase() === normalized && u.password === password
  );
  if (!match) {
    return { error: 'Incorrect email or password. Try demo@safarly.in / Password123' };
  }
  const safeUser = { ...match };
  delete safeUser.password;
  writeJSON(SESSION_KEY, safeUser);
  return { user: safeUser };
}

export function updateUserBaseCity(userId, baseCity) {
  const users = getUsers();
  const updated = users.map((u) => (u.id === userId ? { ...u, baseCity } : u));
  writeJSON(USERS_KEY, updated);
  const current = getCurrentUser();
  if (current && current.id === userId) {
    const next = { ...current, baseCity };
    writeJSON(SESSION_KEY, next);
    return next;
  }
  return current;
}

export function logoutUser() {
  localStorage.removeItem(SESSION_KEY);
}

export function getWishlist(userId) {
  const all = readJSON(WISHLIST_KEY, {});
  return all[userId || 'guest'] || [];
}

export function toggleWishlistItem(userId, tourId) {
  const key = userId || 'guest';
  const all = readJSON(WISHLIST_KEY, {});
  const list = all[key] || [];
  const next = list.includes(tourId)
    ? list.filter((id) => id !== tourId)
    : [...list, tourId];
  all[key] = next;
  writeJSON(WISHLIST_KEY, all);
  return next;
}

export function getBookings(userId) {
  const all = readJSON(BOOKINGS_KEY, []);
  if (!userId) return [];
  return all.filter((b) => b.userId === userId);
}

export function getAllBookingsForAdmin() {
  return readJSON(BOOKINGS_KEY, []);
}

export function createBooking(booking) {
  const all = readJSON(BOOKINGS_KEY, []);
  const record = {
    ...booking,
    id: `BK-${Math.floor(100000 + Math.random() * 900000)}`,
    status: 'Confirmed Request',
    createdAt: new Date().toISOString(),
  };
  writeJSON(BOOKINGS_KEY, [record, ...all]);
  return record;
}

export function cancelBooking(bookingId) {
  const all = readJSON(BOOKINGS_KEY, []);
  const next = all.map((b) =>
    b.id === bookingId ? { ...b, status: 'Cancelled' } : b
  );
  writeJSON(BOOKINGS_KEY, next);
  return next;
}

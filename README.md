# Tour & Travel Website (Safarly — Placeholder Brand)

A responsive React + Vite web application for browsing curated India tour packages, day-by-day itineraries, destination **"What to Visit"** guides, user accounts, quote requests, and an **Admin Pricing Portal**.

> **Brand name:** Update `src/config/brand.js` to change the company name, tagline, contact details, and admin passcode in one place.

## Features

- **22 Curated Tour Packages** with fixed starting base cities and complete day-by-day itineraries:
  - Spiritual & North India: Varanasi, Ayodhya, Sacred Trinity (Varanasi · Ayodhya · Prayagraj), Mathura–Vrindavan, Agra, Delhi, Golden Triangle, Rishikesh & Haridwar, Shimla & Manali, Leh–Ladakh
  - East India: Puri (Jagannath, Konark & Chilika Lake), Darjeeling & Gangtok
  - West India: Royal Rajasthan (Jaipur · Jodhpur · Udaipur), Goa
  - South India: Kerala (Munnar, Thekkady, Alleppey & Kochi), Madurai–Rameswaram–Kanyakumari
  - Getaways from Bengaluru: Coorg & Mysuru, Hampi, Ooty & Coonoor, Chikmagalur, Wayanad, Gokarna
- **17 Destination “What to Visit” Guides** with must-visit landmarks, best travel months, ideal stay, local food specialties, and travel tips.
- **Contact for Price + Admin Pricing Portal (`#admin`)**
  - All tours default to **Contact for Price** (no hardcoded sample prices).
  - Admins can unlock `#admin` (demo passcode: `admin123` in `src/config/brand.js`) to set, update, or clear prices per tour and review customer quote requests.
- **User Accounts, Wishlists & Quote Requests**
  - Sign up / Sign in modal (demo account: `demo@safarly.in` / `Password123`), saved packages wishlist, and **My Trips** planner persisted locally in `localStorage`.
- **Fully Responsive** for desktop, tablet, and mobile phones (compact mobile navbar drawer, swipeable category pills, bottom-sheet itinerary modals, and 2×2 Admin KPI layout).
- **Local Landmark Photography**: High-resolution Wikimedia Commons photos bundled under `public/images/`.

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:5173` (Admin portal at `http://localhost:5173/#admin`).

## Production Build

```bash
npm run build
npm run preview
```

## Note on Persistence

Accounts, wishlists, quote requests, and admin pricing are stored in browser `localStorage` for immediate local use. For production deployment across all visitors, connect a backend database and authentication provider (such as Firebase Auth + Firestore or Supabase).

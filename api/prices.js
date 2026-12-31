import { checkAdminPasscode, readJsonBlob, writeJsonBlob, parseBody } from './_store.js';

const PRICES_PATH = 'prices.json';
const TOUR_ID_RE = /^[a-zA-Z0-9_-]{1,100}$/;

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');

  if (req.method === 'GET') {
    try {
      const prices = await readJsonBlob(PRICES_PATH, {});
      return res.status(200).json({ prices, mode: 'vercel-cloud' });
    } catch (err) {
      return res.status(500).json({ error: 'Failed to load live prices.' });
    }
  }

  if (req.method === 'POST') {
    if (!checkAdminPasscode(req)) {
      return res.status(401).json({ error: 'Invalid admin passcode.' });
    }

    try {
      const body = await parseBody(req);
      const { action, tourId, price } = body || {};

      if (action === 'clearAll') {
        await writeJsonBlob(PRICES_PATH, {});
        return res.status(200).json({ prices: {}, mode: 'vercel-cloud' });
      }

      if (!TOUR_ID_RE.test(String(tourId || ''))) {
        return res.status(400).json({ error: 'Invalid tourId.' });
      }

      const current = await readJsonBlob(PRICES_PATH, {});
      const next = { ...(current && typeof current === 'object' ? current : {}) };

      if (action === 'clear' || price === null || price === '') {
        delete next[tourId];
      } else if (action === 'set') {
        const numeric = Math.round(Number(price));
        if (!Number.isFinite(numeric) || numeric <= 0 || numeric > 10000000) {
          return res.status(400).json({ error: 'Price must be between 1 and 10000000.' });
        }
        next[tourId] = numeric;
      } else {
        return res.status(400).json({ error: 'Unsupported action.' });
      }

      await writeJsonBlob(PRICES_PATH, next);
      return res.status(200).json({ prices: next, mode: 'vercel-cloud' });
    } catch (err) {
      return res.status(500).json({ error: 'Failed to save price to cloud storage.' });
    }
  }

  res.setHeader('Allow', 'GET, POST');
  return res.status(405).json({ error: 'Method not allowed.' });
}

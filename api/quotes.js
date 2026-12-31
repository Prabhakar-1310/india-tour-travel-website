import { checkAdminPasscode, readJsonBlob, writeJsonBlob, parseBody } from './_store.js';

const QUOTES_PATH = 'quotes.json';

function cleanStr(val, max = 200) {
  return String(val || '').trim().slice(0, max);
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');

  if (req.method === 'GET') {
    if (!checkAdminPasscode(req)) {
      return res.status(401).json({ error: 'Invalid admin passcode.' });
    }
    try {
      const quotes = await readJsonBlob(QUOTES_PATH, []);
      return res.status(200).json({ quotes: Array.isArray(quotes) ? quotes : [] });
    } catch {
      return res.status(500).json({ error: 'Failed to load quote requests.' });
    }
  }

  if (req.method === 'POST') {
    try {
      const body = await parseBody(req);
      const tourId = cleanStr(body.tourId, 100);
      const tourTitle = cleanStr(body.tourTitle, 200);
      const travelDate = cleanStr(body.travelDate, 20);
      const travelers = Math.round(Number(body.travelers));
      if (!tourId || !tourTitle || !travelDate || !Number.isFinite(travelers) || travelers < 1 || travelers > 30) {
        return res.status(400).json({ error: 'Missing or invalid quote request details.' });
      }

      const rawPrice = body.totalPrice;
      const totalPrice =
        rawPrice !== null && rawPrice !== undefined && Number.isFinite(Number(rawPrice)) && Number(rawPrice) > 0
          ? Math.round(Number(rawPrice))
          : null;

      const record = {
        id: cleanStr(body.id, 40) || `BK-${Math.floor(100000 + Math.random() * 900000)}`,
        tourId,
        tourTitle,
        imageKey: cleanStr(body.imageKey, 60),
        duration: cleanStr(body.duration, 60),
        baseCityName: cleanStr(body.baseCityName, 80),
        transportMode: cleanStr(body.transportMode, 80),
        travelDate,
        travelers,
        tierLabel: cleanStr(body.tierLabel, 80),
        totalPrice,
        notes: cleanStr(body.notes, 1000),
        userId: cleanStr(body.userId, 80),
        userName: cleanStr(body.userName, 120),
        userEmail: cleanStr(body.userEmail, 160),
        status: 'Confirmed Request',
        createdAt: new Date().toISOString(),
      };

      const existing = await readJsonBlob(QUOTES_PATH, []);
      const list = Array.isArray(existing) ? existing : [];
      const next = [record, ...list].slice(0, 500);
      await writeJsonBlob(QUOTES_PATH, next);
      return res.status(201).json({ quote: record });
    } catch {
      return res.status(500).json({ error: 'Failed to save quote request.' });
    }
  }

  res.setHeader('Allow', 'GET, POST');
  return res.status(405).json({ error: 'Method not allowed.' });
}

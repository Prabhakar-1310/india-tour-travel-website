import { checkAdminPasscode } from './_store.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }
  if (!process.env.ADMIN_PASSCODE) {
    return res.status(503).json({ error: 'ADMIN_PASSCODE is not configured on the server.' });
  }
  if (!checkAdminPasscode(req)) {
    return res.status(401).json({ error: 'Incorrect admin passcode.' });
  }
  return res.status(200).json({ ok: true, mode: 'vercel-cloud' });
}

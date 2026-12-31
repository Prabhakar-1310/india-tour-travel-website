import crypto from 'node:crypto';
import { get, put } from '@vercel/blob';

export function checkAdminPasscode(req) {
  const configured = process.env.ADMIN_PASSCODE || '';
  if (!configured) return false;
  const provided = String(req.headers['x-admin-passcode'] || '');
  const a = Buffer.from(provided, 'utf8');
  const b = Buffer.from(configured, 'utf8');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export async function readJsonBlob(pathname, fallback) {
  try {
    const result = await get(pathname, { access: 'private', useCache: false });
    if (!result || result.statusCode !== 200 || !result.stream) {
      return fallback;
    }
    const text = await new Response(result.stream).text();
    if (!text) return fallback;
    return JSON.parse(text);
  } catch (err) {
    // Treat missing blob as fallback
    const msg = String(err?.message || '').toLowerCase();
    if (err?.name === 'BlobNotFoundError' || msg.includes('not found') || msg.includes('404')) {
      return fallback;
    }
    throw err;
  }
}

export async function writeJsonBlob(pathname, data) {
  await put(pathname, JSON.stringify(data), {
    access: 'private',
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: 'application/json',
  });
}

export async function parseBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string' && req.body.trim()) return JSON.parse(req.body);
  return new Promise((resolve) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
    });
    req.on('end', () => {
      if (!raw.trim()) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        resolve({});
      }
    });
  });
}

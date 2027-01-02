/* Dipakai oleh api/cart.js (Vercel) dan netlify/functions/cart.js (Netlify).
   Dokumentasi: https://api.lynk.id/docs (POST /v1/carts). Kunci API tidak pernah dikirim ke browser. */
const CATALOG = require('./catalog.js');

module.exports = async function createCart(ids) {
  const key = process.env.LYNK_API_KEY;
  if (!key) return { status: 503, body: { error: 'NOT_CONFIGURED' } };
  const all = [...CATALOG.bundles, ...CATALOG.books].filter(p => p.tampil !== false);
  const wanted = [...new Set(Array.isArray(ids) ? ids : [])];
  const picked = wanted.map(id => all.find(p => p.id === id));
  if (!picked.length || picked.some(p => !p)) return { status: 400, body: { error: 'BAD_ITEMS' } };
  if (picked.some(p => !p.blockId)) return { status: 503, body: { error: 'NOT_CONFIGURED' } };

  try {
    const r = await fetch('https://api.lynk.id/v1/carts', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ items: picked.map(p => ({ block_id: p.blockId, quantity: 1 })) }),
      signal: AbortSignal.timeout(9000)
    });
    const j = await r.json().catch(() => ({}));
    const url = j && j.data && j.data.cart_url;
    if (!r.ok || !url) { console.error('lynk.id', r.status, j.code, j.request_id); return { status: 502, body: { error: j.code || 'LYNK_ERROR' } }; }
    const u = new URL(url);
    if (u.protocol !== 'https:' || !/(^|\.)lynk\.id$/.test(u.hostname)) return { status: 502, body: { error: 'BAD_URL' } };
    u.searchParams.set('utm_source', 'website');
    return { status: 200, body: { url: u.href } };
  } catch (e) {
    console.error('lynk.id', e.name);
    return { status: 502, body: { error: 'LYNK_UNAVAILABLE' } };
  }
};

const createCart = require('../../lynk-cart.js');
exports.handler = async (event) => {
  const h = { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' };
  if (event.httpMethod !== 'POST') return { statusCode: 405, headers: h, body: '{"error":"METHOD"}' };
  let b = {}; try { b = JSON.parse(event.body || '{}'); } catch {}
  const out = await createCart(b.items);
  return { statusCode: out.status, headers: h, body: JSON.stringify(out.body) };
};

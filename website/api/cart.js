const createCart = require('../lynk-cart.js');
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'METHOD' });
  let b = req.body; if (typeof b === 'string') { try { b = JSON.parse(b); } catch { b = {}; } }
  const out = await createCart(b && b.items);
  res.setHeader('Cache-Control', 'no-store');
  res.status(out.status).json(out.body);
};

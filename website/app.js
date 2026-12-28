{
const C = CATALOG, base = document.body.dataset.base || '', $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const rp = n => 'Rp' + n.toLocaleString('id-ID'), all = [C.bundle, ...C.books], get = id => all.find(p => p.id === id);
const cover = id => `${base}img/cover-${id === 'paket' ? 'preschool' : id}.webp`;
const oneByOne = C.books.reduce((s, b) => s + b.price, 0);
let cart = []; try { cart = JSON.parse(localStorage.wnCart || '[]').filter(get); } catch {}

document.body.insertAdjacentHTML('beforeend', `<dialog id="view" aria-labelledby="vt"></dialog><dialog id="cart" aria-labelledby="ct"></dialog><div class="toast" role="status"></div>`);
const view = $('#view'), box = $('#cart'), toast = $('.toast'); let tt;
const say = t => { toast.textContent = t; toast.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('on'), 2200); };
const save = () => { try { localStorage.wnCart = JSON.stringify(cart); } catch {} $$('[data-count]').forEach(e => e.textContent = cart.length); marks(); };
const has = id => cart.includes(id) || cart.includes('paket');
const marks = () => $$('[data-add]').forEach(b => { b.textContent = has(b.dataset.add) ? 'Lihat keranjang' : b.dataset.label || 'Tambah ke keranjang'; });

function add(id) {
  if (has(id)) return openCart();
  cart = id === 'paket' ? ['paket'] : [...cart, id];
  save(); view.close(); say(id === 'paket' ? 'Paket 4 buku masuk keranjang' : 'Masuk keranjang'); if (id === 'paket' || cart.length > 1) openCart();
}
function openCart(msg = '') {
  const items = cart.map(get), total = items.reduce((s, p) => s + p.price, 0), n = items.length, p = C.bundle.price, solo = !cart.includes('paket');
  let tip = '';
  if (solo && n === 4) tip = `<div class="tip"><b>Paket 4 buku lebih hemat ${rp(total - p)}.</b> Isinya sama persis.<button class="btn" data-swap>Ganti ke paket, ${rp(p)}</button></div>`;
  else if (solo && n === 3) tip = `<div class="tip"><b>Tambah ${rp(p - total)}, dapat keempat bukunya.</b><button class="btn" data-swap>Ambil paket 4 buku, ${rp(p)}</button></div>`;
  box.innerHTML = `<button class="x" data-close aria-label="Tutup keranjang">×</button><h2 id="ct">Keranjang</h2><div class="lines">${n ? items.map(i => `<div class="line"><img src="${cover(i.id)}" alt="" width="58"><div><b>${i.name}</b><br><button data-del="${i.id}">Hapus</button></div><b>${rp(i.price)}</b></div>`).join('') + tip : `<div class="none"><img src="${base}img/bunny-thinking.webp" alt=""><p>Belum ada buku di sini.</p><button class="btn alt" data-close>Pilih buku</button></div>`}</div>
  ${n ? `<div class="sum"><div><span>Total</span><span class="price">${rp(total)}</span></div><button class="btn" id="pay">Lanjut bayar di lynk.id</button><p id="paynote">${msg || 'Pembayaran diproses lynk.id. Biaya metode pembayaran, jika ada, tampil di sana. Ini file PDF, tidak ada buku yang dikirim.'}</p></div>` : ''}`;
  if (!box.open) box.showModal();
}
async function pay(btn) {
  if (C.preview) { $('#paynote').textContent = 'Ini pratinjau. Di situs aslinya, tombol ini membuka lynk.id dengan semua isi keranjang dalam satu tagihan.'; $('#paynote').className = 'note'; return; }
  btn.disabled = true; btn.textContent = 'Menyiapkan pembayaran…';
  if (C.checkout === 'api') try {
    const r = await fetch('/api/cart', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: cart }) });
    const j = await r.json(); if (r.ok && j.url) return location.assign(j.url);
  } catch {}
  const links = cart.map(get).filter(p => /^https:\/\/([\w-]+\.)*lynk\.id\//.test(p.lynkUrl));
  if (links.length === cart.length && links.length === 1) return location.assign(links[0].lynkUrl);
  btn.hidden = true;
  if (links.length === cart.length) $('#paynote').innerHTML = 'Bayar satu per satu, ya: ' + links.map(p => `<a href="${p.lynkUrl}">${p.name}</a>`).join(', ');
  else { $('#paynote').textContent = 'Pembayaran belum bisa dibuka. Keranjangmu tetap tersimpan, coba lagi sebentar lagi.'; $('#paynote').className = 'note'; }
}
function openBook(id) {
  const b = get(id), n = b.samples;
  view.innerHTML = `<button class="x" data-close aria-label="Tutup contoh">×</button><div class="pages"><div class="strip" tabindex="0" aria-label="Contoh halaman ${b.name}">${Array.from({ length: n }, (_, i) => `<div><img src="${base}contoh/${id}-${i + 1}.webp" alt="Contoh halaman ${i + 1} dari ${b.name}" ${i > 1 ? 'loading="lazy"' : ''} width="900" height="1273"></div>`).join('')}</div><div class="nav"><button data-go="-1" aria-label="Halaman sebelumnya">‹</button><span id="pn">1 dari ${n}</span><button data-go="1" aria-label="Halaman berikutnya">›</button></div></div>
  <div class="info"><h2 id="vt">${b.name}</h2><p>${b.line}</p><p class="price">${rp(b.price)} <small>file PDF, usia 3–5 tahun</small></p><button class="btn" data-add="${id}"></button>${C.showPdfSample ? `<a class="btn alt" href="${base}contoh/contoh-${id}.pdf" download>Unduh contoh gratis (PDF)</a>` : ''}<h3>Yang dilatih</h3><ul>${b.learn.map(x => `<li>${x}</li>`).join('')}</ul><h3>Yang kamu terima</h3><ul>${b.files.map(x => `<li>${x}</li>`).join('')}</ul></div>`;
  const s = view.querySelector('.strip'); s.addEventListener('scroll', () => { view.querySelector('#pn').textContent = `${Math.round(s.scrollLeft / s.clientWidth) + 1} dari ${n}`; }, { passive: true });
  s.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); s.scrollBy({ left: d * s.clientWidth }); } });
  marks(); view.showModal(); s.scrollLeft = 0;
}
/* kartu buku */
const grid = $('#books');
if (grid) {
  grid.innerHTML = C.books.map(b => `<article class="book" data-id="${b.id}"><div class="top ${b.color}"><button class="cover" data-view="${b.id}" aria-label="Lihat contoh ${b.name}"><img src="${cover(b.id)}" alt="Sampul ${b.name}" width="640" height="905"></button></div><div class="txt"><h3>${b.name}</h3><p>${b.line}</p><p>50 halaman, ${b.acts} aktivitas</p><div class="price">${rp(b.price)}</div><button class="btn" data-add="${b.id}"></button><button class="btn alt" data-view="${b.id}">Lihat contoh</button><a class="more" href="${base}buku/${b.id}.html">Detail buku</a></div></article>`).join('');
  $('#pick').innerHTML = C.books.map(b => `<button aria-pressed="false" data-pick="${b.id}">${b.like}</button>`).join('');
}
$$('[data-price]').forEach(e => e.textContent = rp(get(e.dataset.price).price));
$$('[data-save]').forEach(e => e.textContent = `Beli satuan ${rp(oneByOne)}. Dengan paket, hemat ${rp(oneByOne - C.bundle.price)}.`);
/* data produk untuk Google, selalu ikut harga di catalog.js */
const cur = get(document.body.dataset.book);
if (cur) { const ld = document.createElement('script'); ld.type = 'application/ld+json'; ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'Product', name: cur.name, description: cur.line, brand: { '@type': 'Brand', name: 'Wondernest' }, image: new URL(cover(cur.id), location.href).href, offers: { '@type': 'Offer', price: cur.price, priceCurrency: 'IDR', availability: 'https://schema.org/InStock', url: location.href.split('#')[0] } }); document.head.append(ld); }
/* kontak: hanya yang sudah diisi */
const s = C.site, k = [s.email && `<a href="mailto:${s.email}">${s.email}</a>`, s.whatsapp && `<a href="https://wa.me/${s.whatsapp}">WhatsApp</a>`, s.instagram && `<a href="https://instagram.com/${s.instagram}">Instagram</a>`, s.tiktok && `<a href="https://tiktok.com/@${s.tiktok}">TikTok</a>`].filter(Boolean).join('');
$$('[data-contact]').forEach(e => e.innerHTML = k);
/* main sebentar */
const Q = [
  { who: 'bunny-happy', q: 'Ada berapa bebek?', show: ['duck', 'duck', 'duck'], o: ['2', '3', '4'], a: 1, yes: 'Betul, ada tiga bebek!', book: 'math' },
  { who: 'fox-holding', q: 'Mana yang berbeda?', o: ['apple.svg', 'apple.svg', 'pear.svg', 'apple.svg'], a: 2, yes: 'Betul, yang itu buah pir!', book: 'thinkers' },
  { who: 'bird-happy', q: 'Mana yang bunyi awalnya b, seperti book?', o: ['sun.svg', 'cat.svg', 'ball.svg'], a: 2, yes: 'Betul! B-b-ball.', book: 'phonics' },
  { who: 'bear-thinking', q: 'Mana huruf a kecil?', o: ['e', 'a', 'o'], a: 1, yes: 'Betul, itu huruf a kecil!', book: 'preschool' }];
let qi = 0; const game = $('#game'), names = { 'apple.svg': 'apel', 'pear.svg': 'pir', 'sun.svg': 'sun', 'cat.svg': 'cat', 'ball.svg': 'ball' };
function ask() { const q = Q[qi]; game.innerHTML = `<img src="${base}img/${q.who}.webp" alt=""><div class="q"><h3>${q.q}</h3>${q.show ? `<div class="show">${q.show.map(x => `<img src="${base}img/${x}.svg" alt="bebek">`).join('')}</div>` : ''}<div class="opts ${q.o.length > 3 ? 'four' : ''}">${q.o.map((o, i) => `<button data-ans="${i}">${o.endsWith('.svg') ? `<img src="${base}img/${o}" alt="${names[o]}">` : o}</button>`).join('')}</div><div class="say" role="status"></div><div class="cta"></div></div>`; }
if (game) ask();
document.addEventListener('click', e => {
  const t = e.target.closest('button,a'); if (e.target.nodeName === 'DIALOG') return e.target.close(); if (!t) return; const d = t.dataset;
  if (d.add) add(d.add); else if (d.view) openBook(d.view); else if ('cart' in d) openCart(); else if ('close' in d) t.closest('dialog').close();
  else if (d.del) { cart = cart.filter(x => x !== d.del); save(); openCart(); } else if ('swap' in d) { cart = ['paket']; save(); openCart(); } else if (t.id === 'pay') pay(t);
  else if (d.go) { const s = view.querySelector('.strip'); s.scrollBy({ left: d.go * s.clientWidth, behavior: 'smooth' }); }
  else if (d.pick) { const on = t.getAttribute('aria-pressed') !== 'true'; $$('[data-pick]').forEach(b => b.setAttribute('aria-pressed', on && b === t)); $$('.book').forEach(b => b.classList.toggle('dim', on && b.dataset.id !== d.pick)); if (on) $(`.book[data-id=${d.pick}]`).scrollIntoView({ block: 'nearest' }); }
  else if (d.ans) { const q = Q[qi], w = game.querySelector('.say'); if (+d.ans === q.a) { t.className = 'ok'; game.querySelectorAll('[data-ans]').forEach(b => b.disabled = true); w.textContent = q.yes; game.querySelector('.cta').innerHTML = `<button class="btn" data-next>Soal berikutnya</button><button class="btn alt" data-view="${q.book}">Lihat bukunya</button>`; } else { t.className = 'no'; w.textContent = 'Hampir! Coba lihat sekali lagi.'; } }
  else if ('next' in d) { qi = (qi + 1) % Q.length; ask(); } else if (t.classList.contains('pal')) { t.classList.remove('hop'); void t.offsetWidth; t.classList.add('hop'); }
});
save();
}

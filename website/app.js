{
const C = CATALOG, base = document.body.dataset.base || '', $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const rp = n => 'Rp' + n.toLocaleString('id-ID'), books = C.books.filter(b => b.tampil !== false), one = id => books.find(b => b.id === id), bundles = C.bundles.filter(b => b.tampil !== false && b.contains.every(one)), all = [...bundles, ...books], get = id => all.find(p => p.id === id);
const cover = id => `${base}img/cover-${get(id).contains ? get(id).contains.at(-1) : id}.webp`;
const worth = p => p.contains.reduce((s, id) => s + one(id).price, 0), parts = id => get(id).contains || [id], isi = b => `50 halaman, ${b.acts} aktivitas${b.extra ? ', ' + b.extra : ''}`;
let cart = []; try { cart = JSON.parse(localStorage.wnCart || '[]').filter(get); } catch {}

document.body.insertAdjacentHTML('beforeend', `<dialog id="view" aria-labelledby="vt"></dialog><dialog id="cart" aria-labelledby="ct"></dialog><div class="toast" role="status"></div>`);
const view = $('#view'), box = $('#cart'), toast = $('.toast'); let tt;
const say = t => { toast.textContent = t; toast.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('on'), 2200); };
const save = () => { try { localStorage.wnCart = JSON.stringify(cart); } catch {} $$('[data-count]').forEach(e => e.textContent = cart.length); marks(); };
const has = id => cart.includes(id) || cart.some(c => parts(id).every(x => parts(c).includes(x)));
const marks = () => $$('[data-add]').forEach(b => { b.textContent = has(b.dataset.add) ? 'Lihat keranjang' : b.dataset.label || 'Tambah ke keranjang'; });

function add(id) {
  if (has(id)) return openCart();
  const p = get(id);
  cart = [...cart.filter(c => !parts(c).every(x => parts(id).includes(x))), id];
  save(); view.close(); say(p.contains ? 'Paket masuk keranjang' : 'Masuk keranjang'); if (p.contains || cart.length > 1) openCart();
}
/* tawaran paket terbaik: hemat langsung, atau tinggal kurang satu buku */
function offer() {
  const o = bundles.filter(b => !has(b.id)).map(b => {
    const inside = cart.filter(c => parts(c).every(x => b.contains.includes(x))), own = new Set(inside.flatMap(parts));
    return { b, diff: b.price - inside.reduce((s, c) => s + get(c).price, 0), miss: b.contains.filter(x => !own.has(x)) };
  });
  return o.filter(x => x.diff < 0).sort((a, b) => a.diff - b.diff)[0] || o.filter(x => x.miss.length === 1).sort((a, b) => a.diff - b.diff)[0];
}
function openCart(msg = '') {
  const items = cart.map(get), total = items.reduce((s, p) => s + p.price, 0), n = items.length, o = n && offer();
  let tip = '';
  if (o) tip = `<div class="tip"><b>${o.diff < 0 ? `${o.b.name} lebih hemat ${rp(-o.diff)}.` : `Tambah ${rp(o.diff)}, dapat juga ${o.miss.map(x => one(x).name).join(' dan ')}.`}</b>${o.diff < 0 && o.miss.length ? ` Dapat juga ${o.miss.map(x => one(x).name).join(' dan ')}.` : ''}<button class="btn" data-add="${o.b.id}" data-label="Ganti ke paket, ${rp(o.b.price)}"></button></div>`;
  box.innerHTML = `<button class="x" data-close aria-label="Tutup keranjang">×</button><h2 id="ct">Keranjang</h2><div class="lines">${n ? items.map(i => `<div class="line"><img src="${cover(i.id)}" alt="" width="58"><div><b>${i.name}</b><br><button data-del="${i.id}">Hapus</button></div><b>${rp(i.price)}</b></div>`).join('') + tip : `<div class="none"><img src="${base}img/bunny-thinking.webp" alt=""><p>Belum ada buku di sini.</p><button class="btn alt" data-close>Pilih buku</button></div>`}</div>
  ${n ? `<div class="sum"><div><span>Total</span><span class="price">${rp(total)}</span></div><button class="btn" id="pay">Lanjut bayar di lynk.id</button><p id="paynote">${msg || 'Pembayaran diproses lynk.id. Biaya metode pembayaran, jika ada, tampil di sana. Ini file PDF, tidak ada buku yang dikirim.'}</p></div>` : ''}`;
  marks(); if (!box.open) box.showModal();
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
/* jendela contoh: dipakai buku biasa dan buku personal */
function show(name, n, src, info) {
  view.innerHTML = `<button class="x" data-close aria-label="Tutup contoh">×</button><div class="pages"><div class="strip" tabindex="0" aria-label="Contoh halaman ${name}">${Array.from({ length: n }, (_, i) => `<div><img src="${src(i + 1)}" alt="Contoh halaman ${i + 1} dari ${name}" ${i > 1 ? 'loading="lazy"' : ''} width="900" height="1273"></div>`).join('')}</div><div class="nav"><button data-go="-1" aria-label="Halaman sebelumnya">‹</button><span id="pn">1 dari ${n}</span><button data-go="1" aria-label="Halaman berikutnya">›</button></div></div><div class="info"><h2 id="vt">${name}</h2>${info}</div>`;
  const s = view.querySelector('.strip'); s.addEventListener('scroll', () => { view.querySelector('#pn').textContent = `${Math.round(s.scrollLeft / s.clientWidth) + 1} dari ${n}`; }, { passive: true });
  s.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); s.scrollBy({ left: d * s.clientWidth }); } });
  marks(); view.showModal(); s.scrollLeft = 0;
}
function openBook(id) {
  const b = get(id);
  show(b.name, b.samples, i => `${base}contoh/${id}-${i}.webp`, `<p>${b.line}</p><p class="price">${rp(b.price)} <small>file PDF, usia 3–5 tahun</small></p><p>${isi(b)}</p><button class="btn" data-add="${id}"></button>${C.showPdfSample ? `<a class="btn alt" href="${base}contoh/contoh-${id}.pdf" download>Unduh contoh gratis (PDF)</a>` : ''}<h3>Yang dilatih</h3><ul>${b.learn.map(x => `<li>${x}</li>`).join('')}</ul><h3>Yang kamu terima</h3><ul>${b.files.map(x => `<li>${x}</li>`).join('')}</ul>${b.info ? `<p class="warn">${b.info}</p>` : ''}`);
}
/* buku personal: pilih tema di sini, lanjut pesan di WhatsApp. Foto anak tidak pernah lewat situs ini. */
const PS = C.personal, themes = PS && PS.tampil !== false && C.site.whatsapp ? PS.books : [];
const order = b => `https://wa.me/${C.site.whatsapp}?text=${encodeURIComponent(`Halo Wondernest! Saya mau pesan buku personal ${b.name} (${rp(PS.price)}).\n\nNama panggilan anak: \nUmur: \n\nSaya orang tua/walinya. Mohon kirim formulir izin dan cara mengirim fotonya, ya.`)}`;
const orderBtn = b => `<a class="btn" href="${order(b)}" target="_blank" rel="noopener">Pesan lewat WhatsApp</a>`;
function openTheme(id) {
  const b = themes.find(x => x.id === id); if (!b) return;
  show(b.name, PS.samples, i => `${base}contoh/personal-${id}-${i}.webp`, `<p>${b.line}</p><p class="price">${rp(PS.price)} <small>file PDF, usia 3–6 tahun</small></p>${orderBtn(b)}<h3>Yang kamu terima</h3><ul><li>Buku aktivitas PDF A4, ${PS.halaman} halaman</li><li>Karakter si kecil di sampul dan di dalam buku</li><li>Nama si kecil di halaman pembuka dan sertifikat</li><li>Petunjuk dua bahasa, Inggris dan Indonesia</li></ul><p class="warn">Raka di contoh ini karakter buatan AI, bukan pelanggan. Karakter anakmu bergaya kartun 3D: serupa, tapi tidak persis seperti foto.</p>`);
}
const tg = $('#themes');
if (tg) {
  tg.innerHTML = themes.map(b => `<article class="theme"><button class="cover" data-theme="${b.id}" aria-label="Lihat isi ${b.name}"><img src="${base}img/personal/${b.id}.webp" alt="Sampul ${b.name} dengan karakter contoh Raka" loading="lazy" width="640" height="905"></button><div class="txt"><h3>${b.tema}</h3><p>${b.line}</p>${orderBtn(b)}<button class="btn alt" data-theme="${b.id}">Lihat isinya</button></div></article>`).join('');
  if (!themes.length) $$('#personal,[data-personal]').forEach(e => e.hidden = true);
}
if (PS) $$('[data-harga-personal]').forEach(e => e.textContent = rp(PS.price));
/* kartu buku */
const grid = $('#books');
if (grid) {
  grid.innerHTML = books.map(b => `<article class="book" data-id="${b.id}"><div class="top ${b.color}"><button class="cover" data-view="${b.id}" aria-label="Lihat contoh ${b.name}"><img src="${cover(b.id)}" alt="Sampul ${b.name}" width="640" height="905"></button></div><div class="txt">${b.core ? `<div class="core">${b.core}</div>` : ''}<h3>${b.name}${b.baru ? ' <span class="new">Baru</span>' : ''}</h3><p>${b.line}</p><p>${isi(b)}</p><div class="price">${rp(b.price)}</div><button class="btn" data-add="${b.id}"></button><button class="btn alt" data-view="${b.id}">Lihat contoh</button><a class="more" href="${base}buku/${b.id}.html">Detail buku</a></div></article>`).join('');
  $('#pick').innerHTML = books.map(b => `<button aria-pressed="false" data-pick="${b.id}">${b.like}</button>`).join('');
}
const packs = $('#packs');
if (packs) { packs.innerHTML = bundles.map(p => `<article class="packcard"><div class="fan n${p.contains.length}">${p.contains.map(x => `<img src="${cover(x)}" alt="Sampul ${one(x).name}" loading="lazy" width="640" height="905">`).join('')}</div><h3>${p.name}</h3><p>${p.note}</p><div class="big">${rp(p.price)}</div><p>Beli satuan ${rp(worth(p))}. Hemat ${rp(worth(p) - p.price)}.</p><button class="btn" data-add="${p.id}" data-label="Tambah paket ke keranjang"></button></article>`).join(''); if (!bundles.length) $('#paket').hidden = true; }
$$('[data-price]').forEach(e => { const p = get(e.dataset.price); if (p) e.textContent = rp(p.price); });
$$('[data-jumlah]').forEach(e => e.textContent = ['', 'Satu', 'Dua', 'Tiga', 'Empat', 'Lima', 'Enam', 'Tujuh', 'Delapan', 'Sembilan', 'Sepuluh'][books.length] || books.length);
/* paket di halaman buku: paket terbesar yang memuat buku ini */
const here = document.body.dataset.book, up = bundles.filter(p => p.contains.includes(here)).at(-1), band = $('#naik');
if (band) { if (up) band.querySelector('.in').innerHTML = `<div><h2>${up.name}</h2><p style="margin-top:12px">Sudah termasuk buku ini. Beli satuan ${rp(worth(up))}, dengan paket hemat ${rp(worth(up) - up.price)}.</p></div><div><div class="big" style="margin-top:0">${rp(up.price)}</div><button class="btn" data-add="${up.id}" data-label="Tambah paket ke keranjang" style="margin-top:12px"></button></div>`; else band.hidden = true; }
$$('[data-view],[data-need]').forEach(e => { if (!one(e.dataset.view || e.dataset.need)) e.hidden = true; });
if (here && !one(here)) { const m = $('#isi'); m.innerHTML = `<section class="band"><div class="in"><h1>Buku ini belum tersedia</h1><p style="margin:14px 0 22px">Lihat dulu buku lainnya, ya.</p><a class="btn" href="${base}index.html#buku">Pilih buku</a></div></section>`; }
/* data produk untuk Google, selalu ikut harga di catalog.js */
const cur = get(document.body.dataset.book);
if (cur) { const ld = document.createElement('script'); ld.type = 'application/ld+json'; ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'Product', name: cur.name, description: cur.line, brand: { '@type': 'Brand', name: 'Wondernest' }, image: new URL(cover(cur.id), location.href).href, offers: { '@type': 'Offer', price: cur.price, priceCurrency: 'IDR', availability: 'https://schema.org/InStock', url: location.href.split('#')[0] } }); document.head.append(ld); }
/* kontak: hanya yang sudah diisi */
const s = C.site, k = [s.email && `<a href="mailto:${s.email}">${s.email}</a>`, s.whatsapp && `<a href="https://wa.me/${s.whatsapp}">WhatsApp</a>`, s.instagram && `<a href="https://instagram.com/${s.instagram}">Instagram</a>`, s.tiktok && `<a href="https://tiktok.com/@${s.tiktok}">TikTok</a>`, s.youtube && `<a href="https://youtube.com/@${s.youtube}">YouTube</a>`].filter(Boolean).join('');
$$('[data-contact]').forEach(e => e.innerHTML = k);
/* main sebentar */
const Q = [
  { who: 'bunny-happy', q: 'Ada berapa bebek?', show: ['duck', 'duck', 'duck'], o: ['2', '3', '4'], a: 1, yes: 'Betul, ada tiga bebek!', book: 'math' },
  { who: 'fox-holding', q: 'Mana yang berbeda?', o: ['apple.svg', 'apple.svg', 'pear.svg', 'apple.svg'], a: 2, yes: 'Betul, yang itu buah pir!', book: 'thinkers' },
  { who: 'bird-happy', q: 'Mana yang bunyi awalnya b, seperti book?', o: ['sun.svg', 'cat.svg', 'ball.svg'], a: 2, yes: 'Betul! B-b-ball.', book: 'phonics' },
  { who: 'bear-thinking', q: 'Mana huruf a kecil?', o: ['e', 'a', 'o'], a: 1, yes: 'Betul, itu huruf a kecil!', book: 'preschool' },
  { who: 'squirrel-happy', q: 'Tangan kotor! Kita butuh apa?', o: ['book.svg', 'soap.svg', 'sock.svg'], a: 1, yes: 'Betul, pakai sabun!', book: 'lifeskills' },
  { who: 'deer-happy', q: 'Siapa yang sedang senang?', o: ['face-sad.svg', 'face-angry.svg', 'face-happy.svg'], a: 2, yes: 'Betul, Kelinci yang itu senang!', book: 'feelings' }].filter(q => one(q.book));
let qi = 0; const game = $('#game'), names = { 'apple.svg': 'apel', 'pear.svg': 'pir', 'sun.svg': 'sun', 'cat.svg': 'cat', 'ball.svg': 'ball', 'book.svg': 'buku', 'soap.svg': 'sabun', 'sock.svg': 'kaus kaki', 'face-sad.svg': 'wajah pertama', 'face-angry.svg': 'wajah kedua', 'face-happy.svg': 'wajah ketiga' };
function ask() { const q = Q[qi]; game.innerHTML = `<img src="${base}img/${q.who}.webp" alt=""><div class="q"><h3>${q.q}</h3>${q.show ? `<div class="show">${q.show.map(x => `<img src="${base}img/${x}.svg" alt="bebek">`).join('')}</div>` : ''}<div class="opts ${q.o.length > 3 ? 'four' : ''}">${q.o.map((o, i) => `<button data-ans="${i}">${o.endsWith('.svg') ? `<img src="${base}img/${o}" alt="${names[o]}">` : o}</button>`).join('')}</div><div class="say" role="status"></div><div class="cta"></div></div>`; }
if (game && Q.length) ask();
document.addEventListener('click', e => {
  const t = e.target.closest('button,a'); if (e.target.nodeName === 'DIALOG') return e.target.close(); if (!t) return; const d = t.dataset;
  if (d.add) add(d.add); else if (d.view) openBook(d.view); else if (d.theme) openTheme(d.theme); else if ('cart' in d) openCart(); else if ('close' in d) t.closest('dialog').close();
  else if (d.del) { cart = cart.filter(x => x !== d.del); save(); openCart(); } else if (t.id === 'pay') pay(t);
  else if (d.go) { const s = view.querySelector('.strip'); s.scrollBy({ left: d.go * s.clientWidth, behavior: 'smooth' }); }
  else if (d.pick) { const on = t.getAttribute('aria-pressed') !== 'true'; $$('[data-pick]').forEach(b => b.setAttribute('aria-pressed', on && b === t)); $$('.book').forEach(b => b.classList.toggle('dim', on && b.dataset.id !== d.pick)); if (on) $(`.book[data-id=${d.pick}]`).scrollIntoView({ block: 'nearest' }); }
  else if (d.ans) { const q = Q[qi], w = game.querySelector('.say'); if (+d.ans === q.a) { t.className = 'ok'; game.querySelectorAll('[data-ans]').forEach(b => b.disabled = true); w.textContent = q.yes; game.querySelector('.cta').innerHTML = `<button class="btn" data-next>Soal berikutnya</button><button class="btn alt" data-view="${q.book}">Lihat bukunya</button>`; } else { t.className = 'no'; w.textContent = 'Hampir! Coba lihat sekali lagi.'; } }
  else if ('next' in d) { qi = (qi + 1) % Q.length; ask(); } else if (t.classList.contains('pal')) { t.classList.remove('hop'); void t.offsetWidth; t.classList.add('hop'); }
});
save();
}

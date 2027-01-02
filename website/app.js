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
  const items = cart.map(get), total = items.reduce((s, p) => s + p.price, 0), n = items.length, o = n && offer(), pisah = C.checkout === 'link' && n > 1 && items.every(p => p.lynkUrl);
  let tip = '';
  if (o) tip = `<div class="tip"><b>${o.diff < 0 ? `${o.b.name} lebih hemat ${rp(-o.diff)}.` : `Tambah ${rp(o.diff)}, dapat juga ${o.miss.map(x => one(x).name).join(' dan ')}.`}</b>${o.diff < 0 && o.miss.length ? ` Dapat juga ${o.miss.map(x => one(x).name).join(' dan ')}.` : ''}<button class="btn" data-add="${o.b.id}" data-label="Ganti ke paket, ${rp(o.b.price)}"></button></div>`;
  box.innerHTML = `<button class="x" data-close aria-label="Tutup keranjang">×</button><h2 id="ct">Keranjang</h2><div class="lines">${n ? items.map(i => `<div class="line"><img src="${cover(i.id)}" alt="" width="58"><div><b>${i.name}</b><br><button data-del="${i.id}">Hapus</button></div><div class="bayar"><b>${rp(i.price)}</b>${pisah ? `<a class="btn" href="${i.lynkUrl}" target="_blank" rel="noopener" aria-label="Bayar ${i.name}">Bayar</a>` : ''}</div></div>`).join('') + tip : `<div class="none"><img src="${base}img/bunny-thinking.webp" alt=""><p>Belum ada buku di sini.</p><button class="btn alt" data-close>Pilih buku</button></div>`}</div>
  ${n ? `<div class="sum"><div><span>Total</span><span class="price">${rp(total)}</span></div>${pisah ? '<p><b>Tiap produk dibayar terpisah di lynk.id.</b> Tekan Bayar di masing-masing produk. Halaman bayarnya terbuka di tab baru.</p>' : '<button class="btn" id="pay">Lanjut bayar di lynk.id</button>'}<p id="paynote">${msg || 'Pembayaran diproses lynk.id. Biaya metode pembayaran, jika ada, tampil di sana. Ini file PDF, tidak ada buku yang dikirim.'}</p></div>` : ''}`;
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
/* buku personal: isi data di sini, lalu datanya dikirim ke WhatsApp. Foto dan transfer diurus di chat, tidak pernah lewat situs ini. */
const PS = C.personal, themes = PS && PS.tampil !== false && C.site.whatsapp ? PS.books : [];
const payUrl = PS && /^https:\/\/([\w-]+\.)*lynk\.id\//.test(PS.lynkUrl) ? PS.lynkUrl : '';
const edisi = (b, e) => e === 'Lengkap' && b.lengkap ? { nama: 'Lengkap', hal: b.lengkap, harga: PS.hargaLengkap } : { nama: 'Mini', hal: PS.halaman, harga: PS.price };
const tema2 = () => themes.find(x => x.id === draft.tema2 && x.id !== draft.tema), jumlah = () => edisi(themes.find(x => x.id === draft.tema), draft.edisi).harga + (tema2() ? PS.hargaTemaKedua : 0);
const wa = t => `https://wa.me/${C.site.whatsapp}?text=${encodeURIComponent(t)}`, esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
/* isian hanya disimpan sementara di tab ini, supaya tidak hilang saat pembeli membuka lynk.id */
let draft = {}; try { draft = JSON.parse(sessionStorage.wnOrder || '{}'); } catch {}
const keep = () => { try { sessionStorage.wnOrder = JSON.stringify(draft); } catch {} };
if (themes.length) document.body.insertAdjacentHTML('beforeend', '<dialog id="order" aria-labelledby="ot"></dialog>');
const od = $('#order');
function openOrder(id) {
  if (id && draft.terkirim) draft = { ortu: draft.ortu, email: draft.email };
  if (id) draft.tema = id;
  const now = themes.find(x => x.id === draft.tema) || themes[0]; draft.tema = now.id; if (!now.lengkap) draft.edisi = 'Mini'; if (draft.tema2 === now.id) draft.tema2 = '';
  const v = k => esc(draft[k] || ''), opt = (k, x) => `<label class="chip"><input type="radio" name="${k}" value="${x}" required ${draft[k] === x ? 'checked' : ''}><span>${x}</span></label>`;
  od.innerHTML = `<button class="x" data-close aria-label="Tutup formulir">×</button><form id="of"><h2 id="ot">Buku untuk siapa?</h2>${stepBar(2)}
  <input type="hidden" name="tema" value="${now.id}"><div class="chosen"><img src="${base}img/personal/${now.id}.webp" alt="" width="640" height="905"><div><b>${now.name}</b><button type="button" class="link" data-theme="${now.id}">Lihat contoh atau ganti tema</button></div></div>
  ${now.lengkap ? `<fieldset><legend>Edisi</legend><div class="chips two">${['Mini', 'Lengkap'].map(e => { const x = edisi(now, e); return `<label class="chip"><input type="radio" name="edisi" value="${e}" required ${(draft.edisi || 'Mini') === e ? 'checked' : ''}><span><b>${e}, ${rp(x.harga)}</b>${x.hal} halaman</span></label>`; }).join('')}</div></fieldset>` : `<input type="hidden" name="edisi" value="Mini"><p>Edisi Mini, ${PS.halaman} halaman, ${rp(PS.price)}.</p>`}
  <label>Nama lengkap anak<small>Dicetak di buku, jadi cek ejaannya.</small><input name="nama" required maxlength="40" autocomplete="off" value="${v('nama')}"></label>
  <div class="pair"><label>Nama panggilan<input name="panggilan" required maxlength="16" autocomplete="off" value="${v('panggilan')}"></label><label>Umur<input name="umur" required type="number" inputmode="numeric" min="1" max="12" value="${v('umur')}"></label></div>
  <fieldset><legend>Karakternya</legend><div class="chips">${opt('jk', 'Anak laki-laki')}${opt('jk', 'Anak perempuan')}</div></fieldset>
  <label>Ciri khas atau permintaan<small>Boleh dikosongkan. Contoh: pakai kacamata, rambut keriting, berhijab.</small><textarea name="catatan" rows="2" maxlength="200">${v('catatan')}</textarea></label>
  <label>Tambah tema kedua, +${rp(PS.hargaTemaKedua)}<small>Boleh dikosongkan. Satu buku Mini lagi dengan anak yang sama.</small><select name="tema2"><option value="">Tidak, satu buku saja</option>${themes.filter(x => x.id !== now.id).map(x => `<option value="${x.id}" ${draft.tema2 === x.id ? 'selected' : ''}>${x.tema}: ${x.name}</option>`).join('')}</select></label>
  <label>Nama orang tua atau wali<input name="ortu" required maxlength="40" autocomplete="name" value="${v('ortu')}"></label>
  ${payUrl ? `<label>Email<small>Pakai email yang sama saat membayar di lynk.id, supaya pembayaranmu mudah dicocokkan.</small><input name="email" required type="email" maxlength="80" autocomplete="email" value="${v('email')}"></label>` : ''}
  <label class="tick"><input type="checkbox" name="izin" required ${draft.izin ? 'checked' : ''}><span>Saya orang tua atau wali anak ini. Saya mengizinkan fotonya diproses dengan layanan AI untuk membuat buku ini. <a href="${base}kebijakan.html#foto" target="_blank">Aturan foto anak</a></span></label>
  <label class="tick"><input type="checkbox" name="promo" ${draft.promo ? 'checked' : ''}><span>Karakter dan nama panggilannya boleh ditampilkan di media sosial Wondernest. Ini boleh dikosongkan.</span></label>
  <button class="btn">${payUrl ? 'Lanjut bayar' : 'Cek pesanan'}</button></form>`;
  if (view.open) view.close(); if (!od.open) od.showModal(); od.scrollTop = 0;
}
const orderText = () => { const b = themes.find(x => x.id === draft.tema), e = edisi(b, draft.edisi), b2 = tema2(); return ['Halo Wondernest! Saya mau pesan buku personal.', '', `Kode pesanan: ${draft.kode}`, `Buku: ${b.name} (${b.tema})`, `Edisi: ${e.nama}, ${e.hal} halaman, ${rp(e.harga)}`, ...(b2 ? [`Tema kedua: ${b2.name} (${b2.tema}), Mini ${PS.halaman} halaman, +${rp(PS.hargaTemaKedua)}`] : []), `Total: ${rp(jumlah())}`, '', `Nama lengkap anak: ${draft.nama}`, `Nama panggilan: ${draft.panggilan}`, `Umur: ${draft.umur} tahun`, `Karakter: ${draft.jk}`, `Ciri khas/permintaan: ${draft.catatan || '-'}`, '', `Orang tua/wali: ${draft.ortu}`, 'Izin pembuatan buku: ya', `Izin promosi: ${draft.promo ? 'ya' : 'tidak'}`, '', payUrl ? `Saya sudah membayar lewat lynk.id dengan email ${draft.email}.` : 'Setelah ini saya kirim foto anaknya di sini.', payUrl ? 'Setelah ini saya kirim foto anaknya di sini.' : 'Kalau fotonya sudah cocok, mohon info pembayarannya, ya.'].join('\n').trim(); };
function review() {
  const b = themes.find(x => x.id === draft.tema), e = edisi(b, draft.edisi), b2 = tema2(), row = (k, t) => `<div><dt>${k}</dt><dd>${esc(t)}</dd></div>`;
  const send = (cls, t) => `<a class="btn ${cls}" id="kirim" href="${esc(wa(orderText()))}" target="_blank" rel="noopener">${t}</a>`;
  od.innerHTML = `<button class="x" data-close aria-label="Tutup pesanan">×</button><div class="rev"><h2 id="ot" tabindex="-1">Cek pesananmu</h2>${stepBar(3)}<dl>${row('Buku', b.name)}${row('Edisi', `${e.nama}, ${e.hal} halaman`)}${b2 ? row('Tema kedua', `${b2.name}, Mini`) : ''}${row('Nama di buku', draft.nama)}${row('Panggilan', draft.panggilan)}${row('Umur', draft.umur + ' tahun')}${row('Karakter', draft.jk)}${draft.catatan ? row('Permintaan', draft.catatan) : ''}${row('Kode pesanan', draft.kode)}${row('Total', rp(jumlah()))}</dl><button class="link" data-edit>Ubah data</button>
  ${payUrl ? `<h3>1. Bayar di lynk.id</h3><p>Halaman bayar terbuka di tab baru. Pakai email ${esc(draft.email)}, lalu kembali ke sini.</p><a class="btn" id="bayar" href="${payUrl}" target="_blank" rel="noopener">Bayar ${rp(jumlah())}</a><h3>2. Kirim pesanan ke WhatsApp</h3><p>Datamu sudah tertulis di pesannya. Fotonya kamu kirim di chat itu.</p><div id="langkah2">${draft.bayar ? send('', 'Sudah bayar, kirim pesanan') : '<button class="btn" disabled>Bayar dulu, lalu kirim pesanan</button>'}</div>` : `<h3>Kirim pesanan ke WhatsApp</h3><ol class="lanjut"><li>Kirim pesan yang sudah terisi, lalu kirim 2–4 foto si kecil di chat itu.</li><li>Kami cek fotonya. Kalau cocok, kami kirim info transfer ${rp(jumlah())}.</li><li>Kamu cek karakternya dulu. Perbaikan gratis sampai ${PS.maksRevisi} kali.</li></ol>${send('', 'Kirim pesanan ke WhatsApp')}`}
  <p class="warn">File PDF, tidak ada buku fisik yang dikirim. Ada kendala? <a href="${esc(wa(`Halo Wondernest, saya butuh bantuan untuk pesanan ${draft.kode}.`))}" target="_blank" rel="noopener">Tanya lewat WhatsApp</a></p></div>`;
  od.scrollTop = 0; $('#ot').focus();
}
if (od) {
  const read = () => { const f = new FormData($('#of')); ['tema', 'edisi', 'tema2', 'nama', 'panggilan', 'umur', 'jk', 'catatan', 'ortu', 'email'].forEach(k => { draft[k] = String(f.get(k) || '').trim(); }); draft.izin = f.has('izin'); draft.promo = f.has('promo'); keep(); };
  od.addEventListener('input', read);
  od.addEventListener('submit', e => { e.preventDefault(); read();
    const kosong = ['nama', 'panggilan', 'ortu'].find(k => !draft[k]); if (kosong) { const el = e.target.elements[kosong]; el.value = ''; return el.reportValidity(); }
    if (!draft.kode) draft.kode = 'WN-' + Array.from(crypto.getRandomValues(new Uint8Array(5)), n => '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'[n % 32]).join(''); keep(); review(); });
  od.addEventListener('click', e => { if (e.target.closest('#bayar')) { draft.bayar = true; keep(); setTimeout(review, 400); } if (e.target.closest('#kirim')) { draft.terkirim = true; keep(); } });
}
const stepBar = n => `<ol class="stepbar" aria-label="Langkah pesan">${['Lihat contoh', 'Isi data', payUrl ? 'Bayar dan WhatsApp' : 'Kirim ke WhatsApp'].map((t, i) => `<li ${i + 1 === n ? 'aria-current="step"' : ''}>${t}</li>`).join('')}</ol>`;
function openTheme(id) {
  const b = themes.find(x => x.id === id); if (!b) return;
  if (od.open) od.close(); if (view.open) view.close();
  show(b.name, PS.samples, i => `${base}contoh/personal-${id}-${i}.webp`, `${stepBar(1)}<p>${b.line}</p><p class="price">${rp(PS.price)} <small>Mini, ${PS.halaman} halaman</small></p>${b.lengkap ? `<p class="price">${rp(PS.hargaLengkap)} <small>Lengkap, ${b.lengkap} halaman</small></p>` : ''}<button class="btn" data-order="${id}">Pilih buku ini</button><h3>Isi edisi Mini</h3><ul class="isi">${b.isi.map(x => `<li>${x}</li>`).join('')}</ul>${b.lengkap ? `<p>Edisi Lengkap temanya sama, dengan ${b.lengkap} halaman. Gambar contoh di sini dari edisi Mini.</p>` : ''}<h3>Lihat tema lain</h3><div class="menu">${themes.map(x => `<button data-theme="${x.id}" ${x.id === id ? 'aria-current="true"' : ''}><img src="${base}img/personal/${x.id}.webp" alt="" width="640" height="905"><span>${x.tema}</span></button>`).join('')}</div><p class="warn">Raka di contoh ini karakter buatan AI, bukan pelanggan. Di bukumu, gantinya si kecil dengan gaya kartun 3D: serupa, tapi tidak persis seperti foto.</p>`);
}
const tg = $('#themes');
if (tg) {
  tg.innerHTML = themes.map(b => `<article class="theme"><button class="cover" data-theme="${b.id}" aria-label="Lihat isi ${b.name}"><img src="${base}img/personal/${b.id}.webp" alt="Sampul ${b.name} dengan karakter contoh Raka" loading="lazy" width="640" height="905"></button><div class="txt"><h3>${b.tema}</h3><p>${b.line}</p><div class="pages-n">${b.lengkap ? `${PS.halaman} atau ${b.lengkap}` : PS.halaman} halaman</div><button class="btn" data-theme="${b.id}">Lihat contohnya</button></div></article>`).join('');
  if (!themes.length) $$('#personal,[data-personal]').forEach(e => e.hidden = true);
}
if (PS) $$('[data-harga-lengkap]').forEach(e => e.textContent = rp(PS.hargaLengkap));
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
  const t = e.target.closest('button,a'); if (e.target.nodeName === 'DIALOG') return e.target.id === 'order' ? undefined : e.target.close(); if (!t) return; const d = t.dataset;
  if (d.add) add(d.add); else if (d.order) openOrder(d.order); else if ('edit' in d) openOrder(); else if (d.view) openBook(d.view); else if (d.theme) openTheme(d.theme); else if ('cart' in d) openCart(); else if ('close' in d) t.closest('dialog').close();
  else if (d.del) { cart = cart.filter(x => x !== d.del); save(); openCart(); } else if (t.id === 'pay') pay(t);
  else if (d.go) { const s = view.querySelector('.strip'); s.scrollBy({ left: d.go * s.clientWidth, behavior: 'smooth' }); }
  else if (d.pick) { const on = t.getAttribute('aria-pressed') !== 'true'; $$('[data-pick]').forEach(b => b.setAttribute('aria-pressed', on && b === t)); $$('.book').forEach(b => b.classList.toggle('dim', on && b.dataset.id !== d.pick)); if (on) $(`.book[data-id=${d.pick}]`).scrollIntoView({ block: 'nearest' }); }
  else if (d.ans) { const q = Q[qi], w = game.querySelector('.say'); if (+d.ans === q.a) { t.className = 'ok'; game.querySelectorAll('[data-ans]').forEach(b => b.disabled = true); w.textContent = q.yes; game.querySelector('.cta').innerHTML = `<button class="btn" data-next>Soal berikutnya</button><button class="btn alt" data-view="${q.book}">Lihat bukunya</button>`; } else { t.className = 'no'; w.textContent = 'Hampir! Coba lihat sekali lagi.'; } }
  else if ('next' in d) { qi = (qi + 1) % Q.length; ask(); } else if (t.classList.contains('pal')) { t.classList.remove('hop'); void t.offsetWidth; t.classList.add('hop'); }
});
save();
}

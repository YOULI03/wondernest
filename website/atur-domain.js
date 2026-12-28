// Jalankan sekali setelah punya domain:  node atur-domain.js https://wondernest.id
const fs = require('fs'), d = (process.argv[2] || '').replace(/\/$/, '');
if (!/^https:\/\/[\w.-]+$/.test(d)) { console.log('Contoh: node atur-domain.js https://wondernest.id'); process.exit(1); }
const f = ['index.html', 'kebijakan.html', 'robots.txt', 'sitemap.xml', ...fs.readdirSync('buku').map(x => 'buku/' + x)];
f.forEach(x => fs.writeFileSync(x, fs.readFileSync(x, 'utf8').replaceAll('https://GANTI-DOMAIN', d)));
console.log('Selesai:', f.length, 'file memakai', d);

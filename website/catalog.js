/* SATU-SATUNYA FILE YANG PERLU KAMU UBAH UNTUK HARGA, LINK, DAN KONTAK.
   Harga di sini hanya tampilan. Pembeli membayar harga yang tertulis di lynk.id, jadi keduanya harus sama. */
const CATALOG = {
  site: { email: '', whatsapp: '', instagram: '', tiktok: '' }, // whatsapp: 62812xxxxxxx. Yang kosong tidak ditampilkan.
  checkout: 'api',        // 'api' = keranjang jadi satu link lynk.id (butuh LYNK_API_KEY di server). 'link' = pakai lynkUrl per produk.
  showPdfSample: true,    // tombol unduh contoh PDF
  bundle: {
    id: 'paket', name: 'Paket 4 Buku Wondernest', price: 62900, blockId: '', lynkUrl: '',
    note: '200 halaman, 171 aktivitas, 15 file PDF'
  },
  books: [
    { id: 'preschool', name: 'My First Preschool Workbook', short: 'Dasar prasekolah', price: 19000, blockId: '', lynkUrl: '', samples: 5, color: 'yellow', acts: 42,
      line: 'Garis, huruf, angka, bentuk, dan warna. Cocok untuk buku pertama.', like: 'Baru mulai belajar',
      learn: ['Menebalkan garis lurus dan lengkung', 'Mengenal huruf A–Z dan angka 1–10', 'Bentuk, warna, mencocokkan, dan pola', 'Perasaan dan kebiasaan sehari-hari'],
      files: ['Workbook A4, 50 halaman', 'Panduan orang tua', 'Kunci jawaban'] },
    { id: 'thinkers', name: 'Little Thinkers', short: 'Latihan berpikir', price: 19000, blockId: '', lynkUrl: '', samples: 6, color: 'pink', acts: 43,
      line: 'Cari perbedaan, ingat gambar, dan pecahkan teka-teki kecil.', like: 'Suka tebak-tebakan',
      learn: ['Mengamati dan mencari perbedaan', 'Permainan ingatan: lihat, tutup, jawab', 'Mengelompokkan dan mengurutkan cerita', 'Letak, arah, dan teka-teki sederhana'],
      files: ['Workbook A4, 50 halaman', 'Workbook US Letter, isi sama', 'Panduan orang tua', 'Kunci jawaban'] },
    { id: 'math', name: 'Early Math Adventures', short: 'Matematika awal', price: 19000, blockId: '', lynkUrl: '', samples: 6, color: 'sage', acts: 43,
      line: 'Berhitung, membandingkan, mengukur, lalu tambah dan kurang bergambar.', like: 'Senang berhitung',
      learn: ['Mengenal angka 1–20', 'Lebih, kurang, dan sama', 'Bentuk, pola, panjang, dan berat', 'Tambah dan kurang pertama dengan gambar'],
      files: ['Workbook A4, 50 halaman', 'Workbook US Letter, isi sama', 'Panduan orang tua', 'Kunci jawaban'] },
    { id: 'phonics', name: 'Alphabet & Phonics Adventures', short: 'Huruf dan bunyi', price: 19000, blockId: '', lynkUrl: '', samples: 6, color: 'blue', acts: 43,
      line: 'Huruf A–Z dan bunyi awal kata bahasa Inggris.', like: 'Penasaran bahasa Inggris',
      learn: ['Huruf besar dan kecil A–Z', 'Menebalkan dan menulis huruf', 'Mendengar bunyi awal kata Inggris', 'Kosakata bergambar dengan arti Indonesia'],
      files: ['Workbook A4, 50 halaman', 'Workbook US Letter, isi sama', 'Panduan orang tua dengan tabel 26 bunyi', 'Kunci jawaban'] }
  ]
};
if (typeof module !== 'undefined') module.exports = CATALOG;

/* SATU-SATUNYA FILE YANG PERLU KAMU UBAH UNTUK HARGA, LINK, DAN KONTAK.
   Harga di sini hanya tampilan. Pembeli membayar harga yang tertulis di lynk.id, jadi keduanya harus sama. */
const CATALOG = {
  site: { email: 'wondernestcontact@gmail.com', whatsapp: '6285148390466', instagram: 'wondernest.kid', tiktok: 'wondernest.kid', youtube: 'wondernest.family' }, // whatsapp: 62812xxxxxxx. Yang kosong tidak ditampilkan.
  checkout: 'link',       // 'api' = keranjang jadi satu link lynk.id (butuh LYNK_API_KEY di server). 'link' = pakai lynkUrl per produk.
  showPdfSample: true,    // tombol unduh contoh PDF
  /* BUKU PERSONAL: produk utama. Pembeli isi data di situs, lalu datanya terkirim ke WhatsApp (site.whatsapp).
     Foto dan pembayaran (transfer manual) diurus di chat. Kalau nanti mau dibayar di lynk.id, isi lynkUrl.
     price = edisi Mini. hargaLengkap = edisi Lengkap, hanya untuk tema yang punya angka "lengkap" (jumlah halamannya).
     hargaTemaKedua = tambahan untuk satu buku Mini lagi dengan anak yang sama. maksRevisi = batas perbaikan karakter.
     Sampul: img/personal/ID.webp. Contoh halaman: contoh/personal-ID-1.webp sampai -5. */
  personal: {
    price: 24000, hargaLengkap: 39000, hargaTemaKedua: 15000, maksRevisi: 2, lynkUrl: '', halaman: 12, samples: 5, tampil: true,
    books: [
      { id: 'ramadan', name: 'My Happy Ramadan', tema: 'Ramadan', lengkap: 52, line: 'Lentera puasa 30 hari, bintang salat, dan bingo kebaikan.',
        isi: ['Halaman nama si kecil', 'Lentera puasa 30 hari', 'Bintang salat lima waktu', 'Bingo kebaikan', 'Jurnal Ramadan', 'Berhitung', 'Labirin', 'Piring berbuka', 'Mewarnai', 'Mencari gambar', 'Sertifikat'] },
      { id: 'hewan', name: 'My Animal Friends', tema: 'Hewan', lengkap: 60, line: 'Si kecil pakai kostum singa, panda, dan gajah.',
        isi: ['Halaman nama si kecil', 'Kenalan dengan temanya', 'Berhitung', 'Menebalkan garis', 'Mencocokkan bayangan', 'Labirin', 'Mewarnai', 'Mencari gambar', 'Gerak badan', 'Gunting dan susun puzzle', 'Sertifikat'] },
      { id: 'laut', name: 'My Ocean Adventure', tema: 'Laut', line: 'Menyelam, menghitung ikan, lalu menyusun puzzle laut.',
        isi: ['Halaman nama si kecil', 'Kenalan dengan temanya', 'Berhitung', 'Menebalkan garis', 'Mencocokkan bayangan', 'Labirin', 'Mewarnai', 'Mencari gambar', 'Gerak badan', 'Gunting dan susun puzzle', 'Sertifikat'] },
      { id: 'kendaraan', name: 'Go, Go, Vehicles!', tema: 'Kendaraan', line: 'Jadi pemadam, pembalap, dan pilot dalam satu buku.',
        isi: ['Halaman nama si kecil', 'Kenalan dengan temanya', 'Berhitung', 'Menebalkan garis', 'Mencocokkan bayangan', 'Labirin', 'Mewarnai', 'Mencari gambar', 'Gerak badan', 'Gunting dan susun puzzle', 'Sertifikat'] },
      { id: 'dino', name: 'My Dino Adventure', tema: 'Dino', lengkap: 45, line: 'Masuk negeri dino dan bantu si leher panjang.',
        isi: ['Halaman nama si kecil', 'Kenalan dengan temanya', 'Berhitung', 'Menebalkan garis', 'Mencocokkan bayangan', 'Labirin', 'Mewarnai', 'Mencari gambar', 'Gerak badan', 'Gunting dan susun puzzle', 'Sertifikat'] },
      { id: 'sekolah', name: 'Ready for School', tema: 'Siap sekolah', lengkap: 120, line: 'Latihan huruf, angka, pola, dan labirin pertama.',
        isi: ['Halaman nama si kecil', 'Mewarnai diri sendiri', 'Menebalkan garis', 'Menulis huruf', 'Menulis angka', 'Berhitung', 'Melanjutkan pola', 'Mencari gambar', 'Labirin', 'Gerak badan', 'Sertifikat'] }
    ]
  },
  /* Tulis tampil: false untuk menyembunyikan produk yang belum ada di lynk.id. */
  bundles: [
    /* Urutkan dari paket kecil ke besar. */
    { id: 'paket123', name: 'Paket 3 Buku (001–003)', price: 49900, blockId: '', lynkUrl: 'https://lynk.id/pysprep/jx6xzl84po80/checkout', tampil: true,
      contains: ['preschool', 'thinkers', 'math'], note: '150 halaman dan 128 aktivitas: dasar prasekolah, berpikir, dan berhitung.' },
    { id: 'paket456', name: 'Paket 3 Buku (004–006)', price: 49900, blockId: '', lynkUrl: 'https://lynk.id/pysprep/4e1enomk3kxy/checkout', tampil: true,
      contains: ['phonics', 'busy', 'feelings'], note: '150 halaman, 129 aktivitas, dan 268 kartu: huruf dan bunyi, main kartu, dan mengenal perasaan.' },
    { id: 'paket6', name: 'Paket Lengkap 6 Buku (001–006)', price: 99000, blockId: '', lynkUrl: 'https://lynk.id/pysprep/1vkv0zpjzn15/checkout', tampil: true,
      contains: ['preschool', 'thinkers', 'math', 'phonics', 'busy', 'feelings'], note: '300 halaman, 257 aktivitas, dan 268 kartu: seluruh Core Collection.' }
  ],
  books: [
    { id: 'preschool', core: '001 Preschool Foundations', name: 'My First Preschool Workbook', short: 'Dasar prasekolah', price: 19000, blockId: '', lynkUrl: 'https://lynk.id/pysprep/pg7k4jjgp15v/checkout', tampil: true, samples: 5, color: 'yellow', acts: 42,
      line: 'Garis, huruf, angka, bentuk, dan warna. Cocok untuk buku pertama.', like: 'Baru mulai belajar',
      learn: ['Menebalkan garis lurus dan lengkung', 'Mengenal huruf A–Z dan angka 1–10', 'Bentuk, warna, mencocokkan, dan pola', 'Perasaan dan kebiasaan sehari-hari'],
      files: ['Workbook A4, 50 halaman', 'Panduan orang tua', 'Kunci jawaban'] },
    { id: 'thinkers', core: '002 Cognitive Development', name: 'Little Thinkers', short: 'Latihan berpikir', price: 19000, blockId: '', lynkUrl: 'https://lynk.id/pysprep/862zl81ggnvp/checkout', tampil: true, samples: 6, color: 'pink', acts: 43,
      line: 'Cari perbedaan, ingat gambar, dan pecahkan teka-teki kecil.', like: 'Suka tebak-tebakan',
      learn: ['Mengamati dan mencari perbedaan', 'Permainan ingatan: lihat, tutup, jawab', 'Mengelompokkan dan mengurutkan cerita', 'Letak, arah, dan teka-teki sederhana'],
      files: ['Workbook A4, 50 halaman', 'Workbook US Letter, isi sama', 'Panduan orang tua', 'Kunci jawaban'] },
    { id: 'math', core: '003 Early Mathematics', name: 'Early Math Adventures', short: 'Matematika awal', price: 19000, blockId: '', lynkUrl: 'https://lynk.id/pysprep/kp01wl7eyjdj/checkout', tampil: true, samples: 6, color: 'sage', acts: 43,
      line: 'Berhitung, membandingkan, mengukur, lalu tambah dan kurang bergambar.', like: 'Senang berhitung',
      learn: ['Mengenal angka 1–20', 'Lebih, kurang, dan sama', 'Bentuk, pola, panjang, dan berat', 'Tambah dan kurang pertama dengan gambar'],
      files: ['Workbook A4, 50 halaman', 'Workbook US Letter, isi sama', 'Panduan orang tua', 'Kunci jawaban'] },
    { id: 'phonics', core: '004 Early Literacy', name: 'Alphabet & Phonics Adventures', short: 'Huruf dan bunyi', price: 19000, blockId: '', lynkUrl: 'https://lynk.id/pysprep/r8d7y6z9w8ex/checkout', tampil: true, samples: 6, color: 'blue', acts: 43,
      line: 'Huruf A–Z dan bunyi awal kata bahasa Inggris.', like: 'Penasaran bahasa Inggris',
      learn: ['Huruf besar dan kecil A–Z', 'Menebalkan dan menulis huruf', 'Mendengar bunyi awal kata Inggris', 'Kosakata bergambar dengan arti Indonesia'],
      files: ['Workbook A4, 50 halaman', 'Workbook US Letter, isi sama', 'Panduan orang tua dengan tabel 26 bunyi', 'Kunci jawaban'] },
    { id: 'busy', core: '005 Interactive Learning', name: 'Montessori Busy Book', short: 'Papan dan kartu', price: 19000, blockId: '', lynkUrl: 'https://lynk.id/pysprep/pkmk42rqp1e7/checkout', tampil: true, samples: 6, color: 'sand', acts: 43, extra: '192 kartu',
      line: 'Mencocokkan, memilah, dan menyusun kartu. Kartunya bisa dimainkan berulang.', like: 'Suka mencocokkan',
      learn: ['Mencocokkan gambar, warna, bentuk, dan bayangan', 'Memilah dan mengelompokkan benda', 'Pola, urutan, dan puzzle', 'Kegiatan sehari-hari seperti memakai baju'],
      files: ['Workbook A4, 50 halaman', 'Workbook US Letter, isi sama', '192 kartu gunting dan petunjuk cetak', 'Panduan orang tua', 'Kunci jawaban'],
      info: 'Terinspirasi metode Montessori, bukan produk resmi atau bersertifikat Montessori. Orang dewasa yang menggunting kartu. Kartu bukan untuk anak di bawah 3 tahun.' },
    { id: 'feelings', core: '006 Social & Emotional Learning', name: 'Little Hearts, Big Feelings', short: 'Mengenal perasaan', price: 19000, blockId: '', lynkUrl: 'https://lynk.id/pysprep/rjnjren84yxz/checkout', tampil: true, samples: 6, color: 'yellow', acts: 43, extra: '76 kartu',
      line: 'Mengenal delapan perasaan lewat gambar, warna, dan cerita pendek.', like: 'Lagi banyak perasaan',
      learn: ['Senang, sedih, marah, takut, terkejut, tenang, kesal, bersemangat', 'Petunjuk perasaan di wajah dan tubuh', 'Bilang “aku merasa…” dan “aku butuh…”', 'Berbagi, bergantian, dan berhenti sejenak'],
      files: ['Workbook A4, 50 halaman', 'Workbook US Letter, isi sama', '76 kartu perasaan dalam 5 set', 'Panduan orang tua', 'Panduan aktivitas untuk tiap halaman'],
      info: 'Buku belajar dan bermain, bukan tes, terapi, atau pengganti psikolog dan dokter. Orang dewasa yang menggunting kartu. Kartu bukan untuk anak di bawah 3 tahun.' },
    { id: 'lifeskills', name: 'Little Life Skills', short: 'Latihan mandiri', price: 19000, blockId: '', lynkUrl: 'https://lynk.id/pysprep/7g0gm42k3570/checkout', tampil: true, samples: 6, color: 'clay', acts: 43, extra: '39 kartu', baru: true,
      line: 'Cuci tangan, pakai sepatu, merapikan mainan, sampai minta bantuan.', like: 'Maunya “aku sendiri!”',
      learn: ['Merawat diri: tangan, gigi, baju, dan sepatu', 'Rutinitas pagi, bermain, dan tidur', 'Membantu di rumah dan kebiasaan makan', 'Benda aman, aman di jalan, dan meminta bantuan'],
      files: ['Workbook A4, 50 halaman', 'Workbook US Letter, isi sama', '39 kartu dan 4 daftar rutinitas bergambar', 'Versi bahasa Inggris saja (A4)', 'Panduan orang tua', 'Panduan aktivitas dengan jawaban'],
      info: 'Selalu didampingi orang dewasa. Orang dewasa yang menggunting kartu, memotong makanan, dan memegang benda panas. Kartu bukan untuk anak di bawah 3 tahun.' }
  ]
};
if (typeof module !== 'undefined') module.exports = CATALOG;

/* ============================================================
   DAFTAR UNDANGAN — tambah satu objek baru untuk tiap undangan.
   Langkah menambah:
   1. Buat folder  invitations/<slug>/index.html
   2. Tambahkan objek di bawah (slug = nama folder)
   ============================================================ */
window.INVITATIONS = [
  {
    slug: 'sekar-tirta',
    title: 'Sekar & Tirta',
    subtitle: 'Royal Javanese Botanical Watercolor',
    date: '2027-06-19',
    dateLabel: 'Sabtu, 19 Juni 2027',
    city: 'Yogyakarta',
    tags: ['Jawa', 'Watercolor', 'Premium'],
    features: ['Wax seal gate', 'Parallax 5-layer', 'Countdown', 'RSVP & Wishes'],
    // warna untuk thumbnail otomatis: [langit atas, langit bawah, siluet, aksen]
    palette: ['#d9d3ea', '#f8e2cf', '#4a1c24', '#c8a35f'],
    status: 'live'
  }
  /* contoh entri berikutnya:
  ,{
    slug: 'nama-pasangan',
    title: 'A & B',
    subtitle: 'Tema undangan',
    date: '2027-09-12', dateLabel: 'Minggu, 12 September 2027', city: 'Bandung',
    tags: ['Modern'], features: ['Countdown'],
    palette: ['#dfe5d6', '#f6ece4', '#3a4a3b', '#c8a35f'], status: 'live'
  }
  */
];

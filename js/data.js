/**
 * ==========================================================================
 * MASTER TEMPLATE CONFIGURATION — PEKANBARU TRAVEL & CAR RENTAL
 * Ubah data di file ini untuk menyesuaikan nama brand, nomor WhatsApp,
 * armada, jadwal rute, dan FAQ untuk klien bisnis travel Anda.
 * ==========================================================================
 */

window.TEMPLATE_CONFIG = {
  brand: {
    name: 'Lancang Trans',
    companyLegal: 'PT Lancang Trans Nusantara', // Nama PT / CV legal klien untuk footer & dokumen
    city: 'Pekanbaru · Riau',
    tagline: 'Pekanbaru Executive Travel & Rent',
    whatsapp: '6281275001234', // Format internasional tanpa + atau 0 di depan
    phoneDisplay: '0812-7500-1234',
    email: 'reservasi@lancangtrans.co.id',
    address: 'Jl. Soekarno-Hatta No. 88, Marpoyan Damai, Pekanbaru, Riau',
    hours: 'Buka 24 Jam (Admin Fast-Response)',
  },

  tickerRoutes: [
    'PKU → DUM · Tol Permai',
    'PKU → PDG · Kelok 9',
    'PKU → DUR · Tol Permai',
    'PKU → BKT · Payakumbuh',
    'PKU → JMB · Lintas Timur',
    'Antar-jemput Bandara SSK II',
  ],

  /* Rute untuk widget estimasi cepat & papan jadwal */
  travelRoutes: [
    {
      id: 'pku-dum',
      fromCode: 'PKU',
      toCode: 'DUM',
      routeLabel: 'Pekanbaru — Dumai',
      via: 'Via Tol Pekanbaru–Dumai (±2,5 Jam)',
      times: ['07:00', '10:00', '14:00', '18:00', '21:00'],
      vehicle: 'Innova Reborn / Zenix',
      price: 165000,
    },
    {
      id: 'pku-dur',
      fromCode: 'PKU',
      toCode: 'DUR',
      routeLabel: 'Pekanbaru — Duri',
      via: 'Via Tol Permai (±1,5 Jam)',
      times: ['08:00', '11:00', '15:00', '19:00'],
      vehicle: 'Innova Reborn / Avanza',
      price: 135000,
    },
    {
      id: 'pku-pdg',
      fromCode: 'PKU',
      toCode: 'PDG',
      routeLabel: 'Pekanbaru — Padang',
      via: 'Via Kelok 9 & Bukittinggi (±7 Jam)',
      times: ['09:00', '14:00', '20:00'],
      vehicle: 'Innova Zenix / Hiace Premio',
      price: 220000,
    },
    {
      id: 'pku-bkt',
      fromCode: 'PKU',
      toCode: 'BKT',
      routeLabel: 'Pekanbaru — Bukittinggi',
      via: 'Via Payakumbuh (±5 Jam)',
      times: ['08:30', '14:00', '20:00'],
      vehicle: 'Innova Reborn Executive',
      price: 190000,
    },
    {
      id: 'pku-jmb',
      fromCode: 'PKU',
      toCode: 'JMB',
      routeLabel: 'Pekanbaru — Jambi',
      via: 'Via Lintas Timur (±8 Jam)',
      times: ['10:00', '19:30'],
      vehicle: 'Innova Reborn / Hiace',
      price: 260000,
    },
  ],

  /* Zona Antar-Jemput Bandara Sultan Syarif Kasim II */
  airportZones: [
    { id: 'kota', label: 'Pekanbaru Kota / Sudirman / Marpoyan', price: 120000 },
    { id: 'panam', label: 'Panam / Tampan / Rimbo Panjang', price: 145000 },
    { id: 'rumbai', label: 'Rumbai / Stadion Kaharuddin', price: 160000 },
    { id: 'siak', label: 'Drop Langsung ke Kota Siak Sri Indrapura', price: 480000 },
  ],

  /* Daftar Armada Rental */
  fleet: [
    {
      id: 'zenix',
      name: 'Toyota Innova Zenix',
      category: 'mpv',
      categoryLabel: 'MPV Keluarga',
      year: '2024',
      tag: 'Paling Diminati',
      image: 'assets/fleet-mpv.jpg',
      seats: '7 Penumpang',
      transmission: 'Matic CVT',
      fuel: 'Hybrid / Bensin',
      priceWithDriver: 750000,
      priceSelfDrive: 550000,
    },
    {
      id: 'avanza',
      name: 'All New Avanza FWD',
      category: 'mpv',
      categoryLabel: 'MPV Keluarga',
      year: '2024',
      tag: 'Hemat & Nyaman',
      image: 'assets/hero-travel.jpg',
      seats: '7 Penumpang',
      transmission: 'Matic / Manual',
      fuel: 'Irit BBM',
      priceWithDriver: 550000,
      priceSelfDrive: 375000,
    },
    {
      id: 'fortuner',
      name: 'Toyota Fortuner GR',
      category: 'suv',
      categoryLabel: 'Executive SUV',
      year: '2024',
      tag: 'Kunjungan Dinas / VIP',
      image: 'assets/fleet-suv.jpg',
      seats: '7 Penumpang',
      transmission: 'Matic Diesel',
      fuel: 'Diesel Turbo',
      priceWithDriver: 1350000,
      priceSelfDrive: 1050000,
    },
    {
      id: 'hiace-premio',
      name: 'Toyota Hiace Premio',
      category: 'group',
      categoryLabel: 'Hiace & Grup',
      year: '2024',
      tag: 'Rombongan & Wisata',
      image: 'assets/fleet-hiace.jpg',
      seats: '12–14 Penumpang',
      transmission: 'Manual',
      fuel: 'Diesel',
      priceWithDriver: 1450000,
      priceSelfDrive: null, // Khusus dengan sopir
    },
    {
      id: 'reborn',
      name: 'Innova Reborn Diesel',
      category: 'mpv',
      categoryLabel: 'MPV Keluarga',
      year: '2023',
      tag: 'Andalan Lintas Sumatra',
      image: 'assets/fleet-mpv.jpg',
      seats: '7 Penumpang',
      transmission: 'Matic Diesel',
      fuel: 'Diesel',
      priceWithDriver: 700000,
      priceSelfDrive: 500000,
    },
    {
      id: 'pajero',
      name: 'Mitsubishi Pajero Sport',
      category: 'suv',
      categoryLabel: 'Executive SUV',
      year: '2024',
      tag: 'Tangguh & Elegan',
      image: 'assets/fleet-suv.jpg',
      seats: '7 Penumpang',
      transmission: 'Matic Dakar',
      fuel: 'Diesel',
      priceWithDriver: 1350000,
      priceSelfDrive: 1050000,
    },
  ],

  testimonials: [
    { quote: 'Jemput tepat waktu di Panam, mobil wangi, sopir halus lewat Kelok 9.', name: 'Hendra S.', role: 'Pekanbaru', route: 'PKU → PDG' },
    { quote: 'Sewa Zenix dengan sopir 3 hari untuk tamu kantor. Unit baru, tanpa biaya tambahan.', name: 'Nadia P.', role: 'HR Korporat', route: 'Rental 3 hari' },
    { quote: 'Landing malam di SSK II langsung dijemput. Admin WhatsApp cepat membalas.', name: 'Rizal P.', role: 'Dumai', route: 'Bandara SSK II' },
  ],

  faqs: [
    { q: 'Apakah jemput sampai alamat?', a: 'Ya, door-to-door di seluruh area Kota Pekanbaru.' },
    { q: 'Syarat sewa lepas kunci?', a: 'e-KTP, SIM A aktif, dan 1 dokumen pendukung. Verifikasi cepat via WhatsApp.' },
    { q: 'Harga sudah termasuk BBM & tol?', a: 'Harga dasar = mobil + sopir 12 jam. Paket All-In (BBM, tol, parkir) tersedia.' },
    { q: 'Kalau pesawat delay?', a: 'Kami pantau nomor penerbangan. Tanpa biaya tunggu selama delay wajar.' },
  ],
};

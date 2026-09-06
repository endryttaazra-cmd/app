// ============================================================
// SEMARANG ODCB HERITAGE SITES — MODULAR DATA FILE
// ------------------------------------------------------------
// Edit this file directly to update site details, coordinates,
// images, BRT routes, or Grab/Gojek deep-links.
// ============================================================

export const siteCategories = [
  { id: "all", label: "Semua ODCB" },
  { id: "candi", label: "Candi / Temple" },
  { id: "petirtaan", label: "Petirtaan / Sacred Water" },
  { id: "prasasti", label: "Prasasti / Inscription" },
  { id: "situs", label: "Situs Arkeologi" },
];

export const centuryFilters = [
  { id: "all", label: "Semua Abad" },
  { id: "7", label: "Abad 7 M" },
  { id: "8", label: "Abad 8 M" },
  { id: "9", label: "Abad 9 M" },
  { id: "10", label: "Abad 10 M" },
  { id: "11", label: "Abad 11 M" },
  { id: "12", label: "Abad 12–13 M" },
];

export const sites = [
  {
    id: "candi-tugu",
    name: "Candi Tugu",
    classification: "ODCB — Candi (Temple)",
    category: "candi",
    era: "Abad 8–9 M",
    century: "8",
    kingdom: "Mataram Kuno / Wangsa Sanjaya",
    coordinates: { lat: -6.9861, lng: 110.3421 },
    address: "Jl. Walisongo, Kel. Tugurejo, Kec. Tugu, Kota Semarang",
    locationNote: "Alamat pasti terverifikasi (situs terpelihara oleh BPK Wilayah X).",
    history:
      "Candi Tugu merupakan tetenger (penanda) batas wilayah barat Kota Semarang yang diyakini didirikan pada masa Kerajaan Mataram Kuno. Fondasi batu andesit yang tersisa menandakan struktur pemujaan Hindu-Siwa berukuran kecil, dilengkapi arca Nandi dan lingga-yoni yang kini disimpan di Museum Ronggowarsito.",
    significance:
      "Menjadi bukti persebaran budaya Hindu-Jawa di pesisir utara Jawa Tengah pada abad ke-8 M, sekaligus rujukan toponimi Kecamatan Tugu.",
    images: [
      "https://images.unsplash.com/photo-1715704170964-fbd0a6ff3e2a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA3MDB8MHwxfHNlYXJjaHwxfHxhbmNpZW50JTIwdGVtcGxlJTIwaW5kb25lc2lhJTIwc2VtYXJhbmclMjBoZXJpdGFnZXxlbnwwfHx8fDE3ODg2NzI5NDZ8MA&ixlib=rb-4.1.0&q=85",
      "https://images.pexels.com/photos/36663386/pexels-photo-36663386.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    ],
    brt: {
      corridor: "Koridor 1 (Mangkang – Penggaron)",
      nearestStop: "Halte BRT Tugu (Jl. Walisongo)",
      walkDistance: "±150 m dari halte menuju situs",
      fare: "Rp 3.500 (umum) / Rp 1.000 (pelajar)",
    },
  },
  {
    id: "situs-pragota",
    name: "Situs Pragota (Bergota)",
    classification: "ODCB — Situs Arkeologi",
    category: "situs",
    era: "Abad 7–8 M",
    century: "7",
    kingdom: "Prasasti Plumpungan / Kerajaan Hindu Awal Jawa Tengah",
    coordinates: { lat: -6.9995, lng: 110.4187 },
    address: "Bukit Bergota, Kel. Randusari, Kec. Semarang Selatan (deskripsi umum)",
    locationNote: "Titik pasti belum terpublikasi; area umum Bukit Bergota.",
    history:
      "Toponim Pragota disebut dalam Prasasti Plumpungan (750 M) sebagai wilayah di kaki bukit yang menjadi cikal-bakal Semarang. Beberapa serpihan gerabah dan struktur bata kuno ditemukan di area Bergota, menandakan permukiman tua abad ke-7 M.",
    significance:
      "Kunci historis untuk merekonstruksi awal keberadaan permukiman Semarang jauh sebelum masa Kesultanan Demak.",
    images: [
      "https://images.unsplash.com/photo-1771414092846-5fe6dbdfc34e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA3MDB8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWElMjBoaXN0b3JpY2FsJTIwc2l0ZSUyMHN0b25lJTIwc2N1bHB0dXJlfGVufDB8fHx8MTc4ODY3Mjk0N3ww&ixlib=rb-4.1.0&q=85",
      "https://images.pexels.com/photos/5505491/pexels-photo-5505491.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    ],
    brt: {
      corridor: "Koridor 2 (Terboyo – Sisemut) + Feeder K3D",
      nearestStop: "Halte Bergota / RS Kariadi",
      walkDistance: "±500 m menuju punggung bukit",
      fare: "Rp 3.500 (umum) / Rp 1.000 (pelajar)",
    },
  },
  {
    id: "situs-petirtaan-derekan",
    name: "Petirtaan Derekan",
    classification: "ODCB — Petirtaan (Sacred Spring)",
    category: "petirtaan",
    era: "Abad 9 M",
    century: "9",
    kingdom: "Mataram Kuno / Wangsa Syailendra",
    coordinates: { lat: -7.1642, lng: 110.4128 },
    address: "Desa Derekan, Kec. Pringapus, Kab. Semarang",
    locationNote: "Alamat pasti; kolam pemandian kuno aktif dilestarikan.",
    history:
      "Petirtaan Derekan adalah kolam sakral peninggalan abad ke-9 M dengan pancuran batu andesit berbentuk kepala kala. Struktur ini diperkirakan berfungsi sebagai tempat penyucian ritual masa Mataram Kuno, sezaman dengan Candi Ngempon di dekatnya.",
    significance:
      "Salah satu petirtaan tertua yang masih memancarkan air jernih hingga kini, menjadi bukti sistem hidrologi sakral Hindu-Buddha.",
    images: [
      "https://images.pexels.com/photos/5505491/pexels-photo-5505491.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
      "https://images.unsplash.com/photo-1781080853093-91883e58fe83?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA3MDB8MHwxfHNlYXJjaHw0fHxpbmRvbmVzaWElMjBoaXN0b3JpY2FsJTIwc2l0ZSUyMHN0b25lJTIwc2N1bHB0dXJlfGVufDB8fHx8MTc4ODY3Mjk0N3ww&ixlib=rb-4.1.0&q=85",
    ],
    brt: {
      corridor: "Feeder Pringapus (BRT Trans Jateng Semarang–Bawen)",
      nearestStop: "Halte Pringapus (transfer feeder desa)",
      walkDistance: "±800 m menuju Desa Derekan",
      fare: "Rp 4.000 (umum) / Rp 2.000 (pelajar)",
    },
  },
  {
    id: "candi-ngempon",
    name: "Candi Ngempon",
    classification: "ODCB — Candi (Temple Complex)",
    category: "candi",
    era: "Abad 8–9 M",
    century: "8",
    kingdom: "Mataram Kuno",
    coordinates: { lat: -7.1607, lng: 110.4212 },
    address: "Dusun Ngempon, Ds. Ngempon, Kec. Bergas, Kab. Semarang",
    locationNote: "Alamat pasti; kompleks 4 candi Hindu-Siwa.",
    history:
      "Kompleks Candi Ngempon terdiri atas empat bangunan candi Hindu bergaya Jawa Tengahan yang ditemukan tahun 1952. Berbahan batu andesit dengan relief kala-makara sederhana, kompleks ini pernah menjadi sentra pendidikan resi (empu) — asal-usul nama 'Ngempon'.",
    significance:
      "Menunjukkan tradisi keagamaan Siwaistik di lereng Gunung Ungaran serta kaitan dengan Petirtaan Derekan sebagai sistem sakral terpadu.",
    images: [
      "https://images.unsplash.com/photo-1636356727028-daa240ad0d23?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA3MDB8MHwxfHNlYXJjaHwyfHxhbmNpZW50JTIwdGVtcGxlJTIwaW5kb25lc2lhJTIwc2VtYXJhbmclMjBoZXJpdGFnZXxlbnwwfHx8fDE3ODg2NzI5NDZ8MA&ixlib=rb-4.1.0&q=85",
      "https://images.unsplash.com/photo-1715704170964-fbd0a6ff3e2a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA3MDB8MHwxfHNlYXJjaHwxfHxhbmNpZW50JTIwdGVtcGxlJTIwaW5kb25lc2lhJTIwc2VtYXJhbmclMjBoZXJpdGFnZXxlbnwwfHx8fDE3ODg2NzI5NDZ8MA&ixlib=rb-4.1.0&q=85",
    ],
    brt: {
      corridor: "Trans Jateng Koridor Semarang–Bawen",
      nearestStop: "Halte Karangjati / Bergas",
      walkDistance: "±1.2 km ke lokasi (disarankan ride-hailing)",
      fare: "Rp 4.000 (umum) / Rp 2.000 (pelajar)",
    },
  },
  {
    id: "prasasti-sojomerto",
    name: "Prasasti Sojomerto",
    classification: "ODCB — Prasasti (Stone Inscription)",
    category: "prasasti",
    era: "Abad 7 M",
    century: "7",
    kingdom: "Wangsa Syailendra Awal",
    coordinates: { lat: -7.0421, lng: 109.9812 },
    address: "Ds. Sojomerto, Kec. Reban, Kab. Batang (area kultural Semarang Raya)",
    locationNote: "Batu asli disimpan di lokasi; replika di Museum Ronggowarsito Semarang.",
    history:
      "Prasasti Sojomerto berbahasa Melayu Kuno-Jawa Kuno menyebut tokoh Dapunta Selendra sebagai leluhur Wangsa Syailendra. Diperkirakan berasal dari abad ke-7 M dan menjadi kunci penelusuran asal-usul Syailendra sebelum berkuasa di Jawa Tengah.",
    significance:
      "Prasasti awal yang menghubungkan tradisi maritim Sriwijaya-Melayu dengan cikal-bakal wangsa penguasa Candi Borobudur.",
    images: [
      "https://images.unsplash.com/photo-1771414092846-5fe6dbdfc34e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA3MDB8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWElMjBoaXN0b3JpY2FsJTIwc2l0ZSUyMHN0b25lJTIwc2N1bHB0dXJlfGVufDB8fHx8MTc4ODY3Mjk0N3ww&ixlib=rb-4.1.0&q=85",
      "https://images.pexels.com/photos/36663386/pexels-photo-36663386.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    ],
    brt: {
      corridor: "Trans Jateng Semarang–Batang (rencana koridor lanjutan)",
      nearestStop: "Terminal Batang (transfer angkot desa)",
      walkDistance: "±2 km menuju Ds. Sojomerto",
      fare: "Rp 15.000 (umum) — kombinasi BRT & angkot",
    },
  },
  {
    id: "candi-gedong-songo",
    name: "Candi Gedong Songo",
    classification: "ODCB — Kompleks Candi",
    category: "candi",
    era: "Abad 8–9 M",
    century: "9",
    kingdom: "Mataram Kuno / Wangsa Sanjaya",
    coordinates: { lat: -7.2103, lng: 110.3419 },
    address: "Ds. Candi, Kec. Bandungan, Kab. Semarang",
    locationNote: "Alamat pasti; kompleks wisata dan konservasi aktif.",
    history:
      "Kompleks Gedong Songo terdiri dari sembilan bangunan candi Hindu-Siwa di lereng Gunung Ungaran pada ketinggian 1.200–1.400 mdpl. Dibangun pada abad ke-9 M semasa Rakai Pikatan, kompleks ini sezaman dengan Candi Prambanan.",
    significance:
      "Menjadi pusat pemujaan Siwa di dataran tinggi Semarang serta contoh tata letak candi berundak yang selaras dengan lanskap gunung berapi.",
    images: [
      "https://images.unsplash.com/photo-1781080853093-91883e58fe83?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA3MDB8MHwxfHNlYXJjaHw0fHxpbmRvbmVzaWElMjBoaXN0b3JpY2FsJTIwc2l0ZSUyMHN0b25lJTIwc2N1bHB0dXJlfGVufDB8fHx8MTc4ODY3Mjk0N3ww&ixlib=rb-4.1.0&q=85",
      "https://images.unsplash.com/photo-1625639385016-1c2eca2af763?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA3MDB8MHwxfHNlYXJjaHszfHxhbmNpZW50JTIwdGVtcGxlJTIwaW5kb25lc2lhJTIwc2VtYXJhbmclMjBoZXJpdGFnZXxlbnwwfHx8fDE3ODg2NzI5NDZ8MA&ixlib=rb-4.1.0&q=85",
    ],
    brt: {
      corridor: "Trans Jateng Semarang–Bawen + Feeder Bandungan",
      nearestStop: "Halte Bawen / Terminal Bandungan",
      walkDistance: "Lanjut ojek/Grab ±8 km ke tiket masuk",
      fare: "Rp 4.000 BRT + Rp 25.000 Ride-hailing (est.)",
    },
  },
  {
    id: "situs-candi-duduhan",
    name: "Situs Candi Duduhan",
    classification: "ODCB — Situs Arkeologi Candi",
    category: "situs",
    era: "Abad 9–10 M",
    century: "10",
    kingdom: "Mataram Kuno Akhir",
    coordinates: { lat: -7.088, lng: 110.4675 },
    address: "Perumahan Duduhan, Kec. Mijen, Kota Semarang (deskripsi umum)",
    locationNote: "Titik pasti belum diumumkan resmi; area umum Mijen.",
    history:
      "Situs Candi Duduhan ditandai temuan yoni besar dan pondasi batu di sekitar Mijen. Ekskavasi awal menunjukkan struktur berbentuk candi tunggal beraliran Hindu-Siwa dari abad ke-9–10 M.",
    significance:
      "Melengkapi peta persebaran candi di dataran tinggi Semarang barat, memperkuat hipotesis rute peziarahan kuno lintas gunung.",
    images: [
      "https://images.unsplash.com/photo-1636356727028-daa240ad0d23?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA3MDB8MHwxfHNlYXJjaHwyfHxhbmNpZW50JTIwdGVtcGxlJTIwaW5kb25lc2lhJTIwc2VtYXJhbmclMjBoZXJpdGFnZXxlbnwwfHx8fDE3ODg2NzI5NDZ8MA&ixlib=rb-4.1.0&q=85",
      "https://images.pexels.com/photos/36663386/pexels-photo-36663386.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    ],
    brt: {
      corridor: "Koridor 4 (Cangkiran – Stasiun Tawang)",
      nearestStop: "Halte Mijen / RSUD KRMT Wongsonegoro",
      walkDistance: "±700 m menuju perumahan Duduhan",
      fare: "Rp 3.500 (umum) / Rp 1.000 (pelajar)",
    },
  },
  {
    id: "situs-batur",
    name: "Situs Batur",
    classification: "ODCB — Situs Batur / Reruntuhan Candi",
    category: "situs",
    era: "Abad 12–13 M",
    century: "12",
    kingdom: "Kerajaan Kadiri / Singhasari Awal",
    coordinates: { lat: -7.1265, lng: 110.4055 },
    address: "Kel. Gedanganak, Kec. Ungaran Timur, Kab. Semarang",
    locationNote: "Alamat area; lokasi persis dilindungi BPK Wilayah X.",
    history:
      "Situs Batur berupa reruntuhan struktur bata dan yoni berukuran sedang yang diperkirakan berasal dari fase akhir peralihan Mataram–Kadiri (abad 12–13 M). Temuan gerabah menunjukkan aktivitas ritual kecil hingga masa awal Majapahit.",
    significance:
      "Menjadi jembatan kronologis antara masa Mataram Kuno dan Majapahit di kawasan Semarang selatan.",
    images: [
      "https://images.unsplash.com/photo-1625639385016-1c2eca2af763?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA3MDB8MHwxfHNlYXJjaHszfHxhbmNpZW50JTIwdGVtcGxlJTIwaW5kb25lc2lhJTIwc2VtYXJhbmclMjBoZXJpdGFnZXxlbnwwfHx8fDE3ODg2NzI5NDZ8MA&ixlib=rb-4.1.0&q=85",
      "https://images.unsplash.com/photo-1781080853093-91883e58fe83?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA3MDB8MHwxfHNlYXJjaHw0fHxpbmRvbmVzaWElMjBoaXN0b3JpY2FsJTIwc2l0ZSUyMHN0b25lJTIwc2N1bHB0dXJlfGVufDB8fHx8MTc4ODY3Mjk0N3ww&ixlib=rb-4.1.0&q=85",
    ],
    brt: {
      corridor: "Trans Jateng Semarang–Bawen",
      nearestStop: "Halte Ungaran / RSUD Ungaran",
      walkDistance: "±1 km menuju Gedanganak",
      fare: "Rp 4.000 (umum) / Rp 2.000 (pelajar)",
    },
  },
];

// ==== TEAM PROFILE — CLASS X-8 SMA N 5 SEMARANG ====
export const teamMembers = [
  {
    id: 1,
    name: "Bimantara Arya K.",
    role: "Team Leader & Archaeological Researcher",
    age: 16,
    school: "SMA Negeri 5 Semarang — Kelas X-8",
    portfolio:
      "Kurator naskah historis, penulis narasi Abad Mataram Kuno untuk situs Candi Tugu & Pragota.",
    photo:
      "https://images.unsplash.com/photo-1624731557197-9c76e46ef18b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTB8MHwxfHNlYXJjaHwyfHxpbmRvbmVzaWFuJTIwc3R1ZGVudCUyMHRlYW0lMjBwb3J0cmFpdCUyMGhpZ2glMjBzY2hvb2x8ZW58MHx8fHwxNzg4NjcyOTQ2fDA&ixlib=rb-4.1.0&q=85",
    contact: {
      email: "bimantara.arya@sman5-smg.sch.id",
      instagram: "@bima.heritage",
      linkedin: "bimantara-arya",
    },
  },
  {
    id: 2,
    name: "Anindya Putri Maharani",
    role: "Historical Content Specialist & GIS Mapper",
    age: 16,
    school: "SMA Negeri 5 Semarang — Kelas X-8",
    portfolio:
      "Pemetaan koordinat presisi ODCB Semarang dengan QGIS; kontributor konten sejarah abad 7–13 M.",
    photo:
      "https://images.unsplash.com/photo-1618371947323-9f885ca22e81?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTB8MHwxfHNlYXJjaHw0fHxpbmRvbmVzaWFuJTIwc3R1ZGVudCUyMHRlYW0lMjBwb3J0cmFpdCUyMGhpZ2glMjBzY2hvb2x8ZW58MHx8fHwxNzg4NjcyOTQ2fDA&ixlib=rb-4.1.0&q=85",
    contact: {
      email: "anindya.putri@sman5-smg.sch.id",
      instagram: "@nindy.gisscape",
      linkedin: "anindya-putri-maharani",
    },
  },
  {
    id: 3,
    name: "Raditya Faiz Nugroho",
    role: "Full-Stack Developer & Transport Route Integrator",
    age: 15,
    school: "SMA Negeri 5 Semarang — Kelas X-8",
    portfolio:
      "Membangun peta interaktif Leaflet, integrasi deep-link Grab/Gojek, serta pipeline data JSON modular.",
    photo:
      "https://images.unsplash.com/photo-1594923544727-8794d5914331?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTB8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWFuJTIwc3R1ZGVudCUyMHRlYW0lMjBwb3J0cmFpdCUyMGhpZ2glMjBzY2hvb2x8ZW58MHx8fHwxNzg4NjcyOTQ2fDA&ixlib=rb-4.1.0&q=85",
    contact: {
      email: "raditya.faiz@sman5-smg.sch.id",
      instagram: "@radit.devs",
      linkedin: "raditya-faiz-nugroho",
    },
  },
  {
    id: 4,
    name: "Nabila Sekar Kirana",
    role: "UI/UX Designer & Media Curator",
    age: 16,
    school: "SMA Negeri 5 Semarang — Kelas X-8",
    portfolio:
      "Desainer visual bertema parchment royal (maroon-emas), kurator foto & tata letak profil ODCB.",
    photo:
      "https://images.unsplash.com/photo-1618371947078-e6a83940f8cd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTB8MHwxfHNlYXJjaHwzfHxpbmRvbmVzaWFuJTIwc3R1ZGVudCUyMHRlYW0lMjBwb3J0cmFpdCUyMGhpZ2glMjBzY2hvb2x8ZW58MHx8fHwxNzg4NjcyOTQ2fDA&ixlib=rb-4.1.0&q=85",
    contact: {
      email: "nabila.sekar@sman5-smg.sch.id",
      instagram: "@sekar.designs",
      linkedin: "nabila-sekar-kirana",
    },
  },
];

// ==== HELPER: Build ride-hailing deep-links ====
export const buildGrabLink = (lat, lng, name) =>
  `https://grab.com/id/transport/?dropOffLatitude=${lat}&dropOffLongitude=${lng}&dropOffAddress=${encodeURIComponent(
    name
  )}`;

export const buildGojekLink = (lat, lng, name) =>
  `https://gojek.com/id/goride?dropoff_lat=${lat}&dropoff_long=${lng}&dropoff_name=${encodeURIComponent(
    name
  )}`;

export const buildGoogleMapsLink = (lat, lng) =>
  `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;

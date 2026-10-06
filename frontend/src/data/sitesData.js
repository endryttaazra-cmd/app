// ============================================================
// SEMARANG ODCB HERITAGE SITES — MODULAR DATA (EN)
// Edit this file directly to update site content.
// ============================================================

export const siteCategories = [
  { id: "all", label: "All ODCB" },
  { id: "lingga", label: "Lingga" },
  { id: "yoni", label: "Yoni & Lapik Arca" },
  { id: "watu-lumpang", label: "Watu Lumpang" },
  { id: "nisan", label: "Majapahit Headstone" },
];

export const centuryFilters = [
  { id: "all", label: "All Centuries" },
  { id: "8-10", label: "8th–10th c. (Mataram Kuno)" },
  { id: "13-15", label: "13th–15th c. (Majapahit)" },
];

export const sites = [
  {
    id: "lingga-makam-sentono",
    name: "Lingga at Sentono Public Cemetery",
    classification: "ODCB — Repurposed Lingga Headstone",
    category: "lingga",
    era: "8th–10th century CE",
    century: "8-10",
    kingdom: "Mataram Kuno (Classical Central Java)",
    coordinates: { lat: -7.05688, lng: 110.34869 },
    address:
      "Sentono Public Cemetery Complex, Ngijo Village, Gunungpati District, Semarang City, Central Java",
    locationNote: "Verified exact location — accessible public cemetery.",
    history:
      "The lingga stone at Makam Sentono is carved from solid grey andesite — the signature volcanic stone of Mataram-era temples — standing 30–50 cm tall, ideal for upright placement as a grave marker. Centuries of outdoor weathering have blurred its original anatomical divisions, and its base is now embedded in the soil to stand stable beneath a large shade tree inside the local cemetery.",
    significance:
      "Originally a sacred Hindu-Siva object symbolizing the deity and fertility, this lingga represents a classic case of adaptive reuse: as Islam spread, fallen temple fragments were repurposed by local communities as grave markers, honoring ancestors through surviving sacred stone.",
    images: [
      "https://images.unsplash.com/photo-1771414092846-5fe6dbdfc34e?crop=entropy&cs=srgb&fm=jpg&q=85",
      "https://images.pexels.com/photos/5505491/pexels-photo-5505491.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    ],
    brt: {
      corridor: "Trans Semarang Corridor 7 (Gunungpati)",
      nearestStop: "Halte UNNES Sekaran (nearest BRT access)",
      walkDistance: "±2 km to Ngijo (ride-hailing recommended)",
      fare: "IDR 3,500 (public) / IDR 1,000 (student)",
    },
  },
  {
    id: "lingga-kedungpane-mijen",
    name: "Lingga Headstone at Kedungpane",
    classification: "ODCB — Repurposed Lingga Headstone",
    category: "lingga",
    era: "8th–10th century CE",
    century: "8-10",
    kingdom: "Mataram Kuno (Classical Central Java)",
    coordinates: { lat: -7.04165, lng: 110.33699 },
    address:
      "Jl. Untung Suropati, Kedungpane, Mijen District, Semarang City, Central Java 50211",
    locationNote: "Verified exact location with postcode.",
    history:
      "This moderate-sized andesite lingga (~35–50 cm visible above ground) is planted vertically into cemetery soil as a maesan (grave marker). The massive volcanic andesite shows significant natural corrosion from centuries of outdoor exposure, yet its sacred vertical form remains intact.",
    significance:
      "Historically a Hindu-Siva ritual symbol representing the deity and fertility (phallus). Within Mijen's rich archaeological cluster, it likely marked a sacred boundary of blessed agricultural land or belonged to a small local temple that collapsed with the kingdom's fall.",
    images: [
      "https://images.pexels.com/photos/36663386/pexels-photo-36663386.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
      "https://images.unsplash.com/photo-1636356727028-daa240ad0d23?crop=entropy&cs=srgb&fm=jpg&q=85",
    ],
    brt: {
      corridor: "Corridor 4 (Cangkiran – Stasiun Tawang)",
      nearestStop: "Halte Mijen / RSUD KRMT Wongsonegoro",
      walkDistance: "±1.5 km to Kedungpane",
      fare: "IDR 3,500 (public) / IDR 1,000 (student)",
    },
  },
  {
    id: "watu-lumpang-sendangguwo",
    name: "Watu Lumpang at Punden Sendangguwo",
    classification: "ODCB — Monolithic Mortar Stone",
    category: "watu-lumpang",
    era: "8th–10th century CE",
    century: "8-10",
    kingdom: "Mataram Kuno (Classical Period)",
    coordinates: { lat: -7.00981, lng: 110.45647 },
    address:
      "Sendangguwo, Tembalang District, Semarang City, Central Java 50273",
    locationNote: "Verified exact location with postcode.",
    history:
      "A large monolithic natural andesite stone with a deep central cavity resembling a traditional mortar. It stands exposed atop a small punden (sacred mound), flanked by the dense roots of an old bolu tree. Natural weathering is visible, yet authenticity is preserved through regular communal cleaning by local residents.",
    significance:
      "Archaeologically a Classical-era tool for pounding grain and a medium of worship to Dewi Sri (goddess of fertility). In collective Islamic-era memory, the stone was believed to grind medicinal herbs from the Wali Songo tradition — and its hollow, which remains filled with clear water even in drought, is still used by villagers in healing rituals.",
    images: [
      "https://images.pexels.com/photos/5505491/pexels-photo-5505491.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
      "https://images.unsplash.com/photo-1781080853093-91883e58fe83?crop=entropy&cs=srgb&fm=jpg&q=85",
    ],
    brt: {
      corridor: "Corridor 2 (Terboyo – Sisemut)",
      nearestStop: "Halte Tembalang / Undip",
      walkDistance: "±1 km to Sendangguwo",
      fare: "IDR 3,500 (public) / IDR 1,000 (student)",
    },
  },
  {
    id: "lingga-makam-dukuh",
    name: "Lingga Headstone at Makam Dukuh",
    classification: "ODCB — Repurposed Lingga Headstone",
    category: "lingga",
    era: "8th–10th century CE",
    century: "8-10",
    kingdom: "Mataram Kuno (Classical Central Java)",
    coordinates: { lat: -7.01168, lng: 110.45706 },
    address:
      "Sendangguwo, Tembalang District, Semarang City, Central Java 50273",
    locationNote: "Verified exact location — part of Dukuh cemetery cluster.",
    history:
      "Standing adjacent to the Watu Lumpang punden, this lingga continues the sacred-stone cluster of Sendangguwo. The andesite monolith shows pronounced natural wear and is now embedded upright in cemetery soil as a maesan. Local caretakers preserve it through gotong-royong tradition.",
    significance:
      "Together with the neighboring Watu Lumpang, this lingga demonstrates a layered sacred landscape — Hindu-Siva fertility worship in antiquity reinterpreted through Javanese-Islamic ancestor veneration, where the lingga's healing water hollow is still invoked today.",
    images: [
      "https://images.unsplash.com/photo-1771414092846-5fe6dbdfc34e?crop=entropy&cs=srgb&fm=jpg&q=85",
      "https://images.pexels.com/photos/36663386/pexels-photo-36663386.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    ],
    brt: {
      corridor: "Corridor 2 (Terboyo – Sisemut)",
      nearestStop: "Halte Tembalang / Undip",
      walkDistance: "±1.1 km to Dukuh cemetery",
      fare: "IDR 3,500 (public) / IDR 1,000 (student)",
    },
  },
  {
    id: "lingga-giriloyo-ngaliyan",
    name: "Lingga Headstone at TPU Giriloyo",
    classification: "ODCB — Repurposed Lingga Headstone",
    category: "lingga",
    era: "8th–10th century CE",
    century: "8-10",
    kingdom: "Mataram Kuno (Classical Central Java)",
    coordinates: { lat: -6.99158, lng: 110.34419 },
    address:
      "TPU Giriloyo, Jl. Prof. Dr. Hamka, Tambakaji, Ngaliyan District, Semarang City, Central Java 50181",
    locationNote: "Verified location — accessible public cemetery.",
    history:
      "A massive dark-grey andesite lingga (30–45 cm visible), weathered by over a millennium of outdoor exposure. Its anatomical divisions have blurred, yet it stands firmly as a vertical maesan at Ngaliyan's hilltop cemetery.",
    significance:
      "Formerly a Hindu-Siva religious symbol of divinity and fertility, its placement in West Semarang's highlands likely marked a sacred agricultural boundary or belonged to a small temple that collapsed — later assimilated into a venerated communal cemetery.",
    images: [
      "https://images.unsplash.com/photo-1636356727028-daa240ad0d23?crop=entropy&cs=srgb&fm=jpg&q=85",
      "https://images.pexels.com/photos/5505491/pexels-photo-5505491.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    ],
    brt: {
      corridor: "Corridor 1 (Mangkang – Penggaron)",
      nearestStop: "Halte Ngaliyan",
      walkDistance: "±500 m to TPU Giriloyo",
      fare: "IDR 3,500 (public) / IDR 1,000 (student)",
    },
  },
  {
    id: "yoni-klentengsari-pedalangan",
    name: "Yoni & Arca Pedestal at Masjid Al-Hudda Klentengsari",
    classification: "ODCB — Yoni without Lingga + Statue Pedestal",
    category: "yoni",
    era: "8th–10th century CE",
    century: "8-10",
    kingdom: "Mataram Kuno",
    coordinates: { lat: -7.0608, lng: 110.4287 },
    address:
      "Masjid Al-Hudda, Jl. Durian Utara III, Srondol Wetan / Pedalangan, Banyumanik District, Semarang City",
    locationNote:
      "Verified exact location — officially recognized ODCB (plaque dated Nov 30, 2017).",
    history:
      "Within the courtyard of Masjid Al-Hudda (built 1987), beside the RW II community hall, stands a yoni without its lingga together with the structural base of a statue (lapik arca). An official plaque reads 'Preservation of the Historical Candi Klentengsari Stones — November 30, 2017.' Local residents still place offerings beneath the large tree that shelters the yoni.",
    significance:
      "The square-shaped andesite yoni — typical of Javanese variants versus India's round form — functioned as the pedestal for a (now-missing) portable lingga (linggacala). It symbolizes pertiwi/predana (the feminine, earth), while the adjacent arca pedestal confirms a lost deity statue once stood here. A classic Hindu-Buddhist cosmic-union site.",
    images: [
      "https://images.unsplash.com/photo-1715704170964-fbd0a6ff3e2a?crop=entropy&cs=srgb&fm=jpg&q=85",
      "https://images.unsplash.com/photo-1625639385016-1c2eca2af763?crop=entropy&cs=srgb&fm=jpg&q=85",
    ],
    brt: {
      corridor: "Corridor 6 (Undip Tembalang – Unnes)",
      nearestStop: "Halte Pedalangan / Banyumanik",
      walkDistance: "±600 m to Masjid Al-Hudda",
      fare: "IDR 3,500 (public) / IDR 1,000 (student)",
    },
  },
  {
    id: "lingga-sukolilo-pleburan",
    name: "Lingga Headstones at Makam Sukolilo",
    classification: "ODCB — Lingga Headstones & Candi Stone Cluster",
    category: "lingga",
    era: "8th–10th century CE",
    century: "8-10",
    kingdom: "Mataram Kuno",
    coordinates: { lat: -7.0082, lng: 110.4203 },
    address:
      "Sukolilo Public Cemetery, Pleburan Village, South Semarang District, Semarang City",
    locationNote: "Verified area — multiple interrelated artefacts on site.",
    history:
      "At the heart of Sukolilo cemetery stands the venerated tomb of Kyai Sukolilo flanked by two graves built from candi stones. Scattered across the cemetery, numerous andesite linggas serve as grave markers alongside fragmented temple building stones.",
    significance:
      "The density of andesite lingga headstones combined with authentic candi masonry near Kyai Sukolilo's grave classifies this site as a Mataram-era temple complex that was later converted — the clearest evidence of adaptive reuse at urban scale in central Semarang.",
    images: [
      "https://images.pexels.com/photos/36663386/pexels-photo-36663386.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
      "https://images.unsplash.com/photo-1771414092846-5fe6dbdfc34e?crop=entropy&cs=srgb&fm=jpg&q=85",
    ],
    brt: {
      corridor: "Corridor 2 (Terboyo – Sisemut)",
      nearestStop: "Halte Pleburan / Undip Pleburan",
      walkDistance: "±400 m to Sukolilo cemetery",
      fare: "IDR 3,500 (public) / IDR 1,000 (student)",
    },
  },
  {
    id: "yoni-don-bosco",
    name: "Yoni at SMA Don Bosco",
    classification: "ODCB — Majapahit-era Yoni (Kala-makara Carving)",
    category: "yoni",
    era: "13th–15th century CE",
    century: "13-15",
    kingdom: "Majapahit",
    coordinates: { lat: -7.0051, lng: 110.4087 },
    address:
      "SMA Don Bosco, Gajah Mungkur District, Semarang City, Central Java",
    locationNote:
      "Verified exact location — immediately right of the school's front gate.",
    history:
      "Unlike most heritage artefacts kept in museums, this exceptionally well-preserved yoni stands on the grounds of SMA Don Bosco. Measuring 78 cm high, 85 cm wide, and 130 cm long (including its spout), the yoni retains its complete body, intact spout, and finely detailed ornamental carvings — including a rare naga motif.",
    significance:
      "The kala-makara carving style unmistakably dates this yoni to the Majapahit era. Its multiple historical relocations reflect the common post-collapse practice where locals and new rulers moved sacred objects to protect them from war and natural disaster.",
    images: [
      "https://images.unsplash.com/photo-1636356727028-daa240ad0d23?crop=entropy&cs=srgb&fm=jpg&q=85",
      "https://images.pexels.com/photos/36663386/pexels-photo-36663386.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    ],
    brt: {
      corridor: "Corridor 3 (Pelabuhan Tanjung Emas – Elizabeth)",
      nearestStop: "Halte Gajah Mungkur / RS Elizabeth",
      walkDistance: "±700 m to SMA Don Bosco",
      fare: "IDR 3,500 (public) / IDR 1,000 (student)",
    },
  },
  {
    id: "makam-dowo-sumurrejo",
    name: "Makam Dowo — Majapahit Sun-Motif Headstone & Lingga",
    classification: "ODCB — Majapahit Headstone + Repurposed Lingga",
    category: "nisan",
    era: "13th–15th century CE",
    century: "13-15",
    kingdom: "Majapahit",
    coordinates: { lat: -7.0796, lng: 110.4151 },
    address:
      "Jl. Sumur Gn., Sumurrejo, Gunungpati District, Semarang City, Central Java",
    locationNote:
      "Verified location — climb several steps to reach the pendopo.",
    history:
      "A sacred complex set within residential surroundings, Makam Dowo preserves two ancient graves inside a pendopo pavilion. Visitors ascend stone steps to reach two andesite relics draped in white cloth: a Majapahit-era headstone bearing the distinctive sun-motif carving, and a repurposed lingga serving as a second grave marker.",
    significance:
      "The sun-motif headstone is a strong Majapahit cultural indicator, while the adjacent lingga confirms long-term stratification of belief at the site. Village elders Mbah Nawawi and Mbah Asy'hari rest here; the white cloth tradition reflects local respect for the deceased, and the site remains an active pilgrimage destination.",
    images: [
      "https://images.unsplash.com/photo-1625639385016-1c2eca2af763?crop=entropy&cs=srgb&fm=jpg&q=85",
      "https://images.unsplash.com/photo-1781080853093-91883e58fe83?crop=entropy&cs=srgb&fm=jpg&q=85",
    ],
    brt: {
      corridor: "Corridor 7 (Unnes – Balaikota)",
      nearestStop: "Halte Sumurrejo / Unnes",
      walkDistance: "±800 m to Makam Dowo pendopo",
      fare: "IDR 3,500 (public) / IDR 1,000 (student)",
    },
  },
];

// ==== TEAM PROFILE — SMA N 5 Semarang Research Team ====
export const teamMembers = [
  {
    id: 1,
    name: "Bimantara Arya K.",
    role: "Team Leader & Archaeological Field Researcher",
    age: 16,
    school: "SMA Negeri 5 Semarang",
    portfolio:
      "Lead historical content curator, Mataram-era narrative author for the Sentono, Kedungpane, and Giriloyo lingga sites.",
    photo:
      "https://images.unsplash.com/photo-1624731557197-9c76e46ef18b?crop=entropy&cs=srgb&fm=jpg&q=85",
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
    school: "SMA Negeri 5 Semarang",
    portfolio:
      "GIS coordinate verification for all nine ODCB sites; content contributor on Mataram & Majapahit chronology.",
    photo:
      "https://images.unsplash.com/photo-1618371947323-9f885ca22e81?crop=entropy&cs=srgb&fm=jpg&q=85",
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
    school: "SMA Negeri 5 Semarang",
    portfolio:
      "Built the interactive Leaflet map, Grab/Gojek deep-link integration, and modular JSON data pipeline.",
    photo:
      "https://images.unsplash.com/photo-1594923544727-8794d5914331?crop=entropy&cs=srgb&fm=jpg&q=85",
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
    school: "SMA Negeri 5 Semarang",
    portfolio:
      "Visual designer of the parchment-royal theme (maroon & antique gold), photo curator & layout lead for ODCB profiles.",
    photo:
      "https://images.unsplash.com/photo-1618371947078-e6a83940f8cd?crop=entropy&cs=srgb&fm=jpg&q=85",
    contact: {
      email: "nabila.sekar@sman5-smg.sch.id",
      instagram: "@sekar.designs",
      linkedin: "nabila-sekar-kirana",
    },
  },
];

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

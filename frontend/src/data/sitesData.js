// ============================================================
// SEMARANG ODCB HERITAGE SITES — MODULAR DATA (EN)
// Edit this file directly to update site content.
//
// HOW TO EDIT A SITE:
//  - photos      : 4 photos from different angles → { src, angle }
//  - dimensions  : height / width / length in CENTIMETERS (used by Measurement Tools)
//  - research    : excavation, fieldResearch, interview, analysis (text blocks)
//  - community   : local caretaker / community hub + phone (tel: link)
//  - credits     : photo sources & data references
// ============================================================

const IMG = {
  a: "https://images.unsplash.com/photo-1771414092846-5fe6dbdfc34e?crop=entropy&cs=srgb&fm=jpg&q=85",
  b: "https://images.pexels.com/photos/5505491/pexels-photo-5505491.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  c: "https://images.pexels.com/photos/36663386/pexels-photo-36663386.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  d: "https://images.unsplash.com/photo-1636356727028-daa240ad0d23?crop=entropy&cs=srgb&fm=jpg&q=85",
  e: "https://images.unsplash.com/photo-1781080853093-91883e58fe83?crop=entropy&cs=srgb&fm=jpg&q=85",
  f: "https://images.unsplash.com/photo-1715704170964-fbd0a6ff3e2a?crop=entropy&cs=srgb&fm=jpg&q=85",
  g: "https://images.unsplash.com/photo-1625639385016-1c2eca2af763?crop=entropy&cs=srgb&fm=jpg&q=85",
};

const ANGLES = ["Front view", "Side view (left)", "Rear view", "Top-down detail"];
const photos = (...keys) => keys.map((k, i) => ({ src: IMG[k], angle: ANGLES[i] }));

const TEAM_CREDIT = "Field photography: SMAN 5 Semarang Research Team (2026)";
const BPK_REF = "Reference: BPK Wilayah X Jawa Tengah — ODCB inventory & field survey notes";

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
    photos: [
      { src: "/images/sites/lingga-makam-sentono/1.webp", angle: "Front view — moss-covered lingga in situ" },
      { src: "/images/sites/lingga-makam-sentono/2.webp", angle: "Close-up — weathered andesite & moss detail" },
      { src: "/images/sites/lingga-makam-sentono/3.webp", angle: "Cluster view — paired lingga headstones" },
      { src: "/images/sites/lingga-makam-sentono/4.webp", angle: "Wide view — scattered linggas across the cemetery" },
    ],
    dimensions: { height: 40, width: 18, length: 18, estimated: true, note: "30–50 cm visible above ground; base buried." },
    research: {
      excavation:
        "No formal excavation has been conducted. The lingga remains in situ with its base embedded in cemetery soil; surface observation only, to respect the active burial ground.",
      fieldResearch:
        "Field survey documented the stone material (grey andesite), visible height, surface weathering, and its placement beneath a large shade tree inside the cemetery.",
      interview:
        "Local cemetery caretaker (name withheld) confirmed the stone has served as a grave marker 'since the time of the elders' and is cleaned during communal nyadran traditions.",
      analysis:
        "Material and form are consistent with Classical Mataram lingga fragments. Adaptive reuse as a maesan (headstone) places it within the well-documented Hindu-to-Islamic transition pattern of rural Central Java.",
    },
    community: { name: "Sentono Cemetery Caretaker (Juru Kunci)", role: "Local community hub", phone: "0851 7329 6133" },
    credits: ["Field photography: SMAN 5 Semarang Research Team (17 Jan 2026)", BPK_REF, "Interview: Sentono cemetery caretaker, Ngijo (2026)"],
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
    photos: [
      { src: "/images/sites/lingga-kedungpane-mijen/1.webp", angle: "Front view — paired lingga headstones flanking a grave" },
      { src: "/images/sites/lingga-kedungpane-mijen/2.webp", angle: "Side view — carved lingga beneath the shade tree" },
      { src: "/images/sites/lingga-kedungpane-mijen/3.webp", angle: "Top-down detail — carving & moss-covered stones" },
      { src: "/images/sites/lingga-kedungpane-mijen/4.webp", angle: "Wide view — cemetery cluster with candi-stone grave" },
    ],
    dimensions: { height: 42, width: 20, length: 20, estimated: true, note: "35–50 cm visible above ground." },
    research: {
      excavation:
        "No excavation. The lingga is planted vertically into cemetery soil; sub-surface extent is unknown.",
      fieldResearch:
        "Surface documentation recorded heavy natural corrosion, cylindrical upper section, and its function as a grave marker within the Kedungpane cemetery.",
      interview:
        "Residents of Kedungpane relate that several similar stones once stood in the area, supporting the hypothesis of a scattered temple cluster in Mijen.",
      analysis:
        "The site fits the Mijen archaeological cluster pattern — likely a boundary marker of sacred agricultural land or a remnant of a collapsed minor shrine.",
    },
    community: { name: "Kedungpane Cemetery Caretaker", role: "Local community hub", phone: "0851 7329 6133" },
    credits: ["Field photography: SMAN 5 Semarang Research Team (17 Jan 2026)", BPK_REF, "Interview: Kedungpane residents, Mijen (2026)"],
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
    photos: [
      { src: "/images/sites/watu-lumpang-sendangguwo/2.webp", angle: "Front view — mortar stone with wooden lid, draped in white cloth" },
      { src: "/images/sites/watu-lumpang-sendangguwo/3.webp", angle: "Side view — companion stone, measured 1.26 m × 79 cm" },
      { src: "/images/sites/watu-lumpang-sendangguwo/1.webp", angle: "Top-down detail — measuring the water-filled cavity" },
      { src: "/images/sites/watu-lumpang-sendangguwo/4.webp", angle: "Wide view — carved stone fragment (3.59 m) at the punden" },
    ],
    dimensions: { height: 79, width: 126, length: 126, estimated: false, note: "Measured on site: 79 cm high, 1.26 m across; 47 cm across the top. Cavity holds water year-round. A carved stone fragment 3.59 m long × 29 cm high lies beside it." },
    research: {
      excavation:
        "No excavation; the punden mound is a protected sacred space. The stone sits exposed among the roots of an old bolu tree.",
      fieldResearch:
        "On-site measurement: the main stone stands 79 cm high and 1.26 m across (47 cm across the top); the central cavity was measured with a tape and documented holding a permanent pool of water. A carved stone fragment 3.59 m long × 29 cm high was recorded beside it.",
      interview:
        "Village elders explained the stone's role in healing rituals and its association with Wali Songo herbal traditions; it is cleaned communally on sacred days.",
      analysis:
        "Form and cavity are typical of Classical-era watu lumpang used for grain processing and Dewi Sri veneration, later reinterpreted within Javanese-Islamic ritual practice.",
    },
    community: { name: "Punden Sendangguwo Caretaker", role: "Local community hub", phone: "0851 7329 6133" },
    credits: ["Field photography & measurements: SMAN 5 Semarang Research Team (2026)", BPK_REF, "Interview: Sendangguwo village elders (2026)"],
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
    photos: [
      { src: "/images/sites/lingga-makam-dukuh/4.webp", angle: "Wide view — the ancient grave amid modern headstones at Makam Dukuh" },
      { src: "/images/sites/lingga-makam-dukuh/3.webp", angle: "Front view — carved andesite headstone with offering kendi" },
      { src: "/images/sites/lingga-makam-dukuh/1.webp", angle: "Side view — stepped mouldings of the temple-stone headstone" },
      { src: "/images/sites/lingga-makam-dukuh/2.webp", angle: "Top-down detail — measuring the grave slab & offering bowl" },
    ],
    dimensions: { height: 40, width: 18, length: 18, estimated: true, note: "Visible portion only; base embedded in soil." },
    research: {
      excavation:
        "No excavation; the stone remains in situ within an active cemetery.",
      fieldResearch:
        "Documented the lingga's position relative to the Watu Lumpang punden (±150 m) and recorded surface wear and upright placement.",
      interview:
        "Dukuh cemetery caretakers described gotong-royong maintenance of the grave cluster and the continued reverence for the stone.",
      analysis:
        "Spatial proximity to the Watu Lumpang supports interpretation of Sendangguwo as a single layered sacred landscape spanning Hindu-Siva and Javanese-Islamic periods.",
    },
    community: { name: "Makam Dukuh Caretaker", role: "Local community hub", phone: "0851 7329 6133" },
    credits: ["Field photography: SMAN 5 Semarang Research Team (2026)", BPK_REF, "Interview: Dukuh cemetery caretakers (2026)"],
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
    photos: [
      { src: "/images/sites/lingga-giriloyo-ngaliyan/4.webp", angle: "Front view — paired lingga headstones beside a tiled grave" },
      { src: "/images/sites/lingga-giriloyo-ngaliyan/3.webp", angle: "Side view — weathered andesite lingga at the cemetery edge" },
      { src: "/images/sites/lingga-giriloyo-ngaliyan/2.webp", angle: "Top-down detail — faceted shaft and carved base" },
      { src: "/images/sites/lingga-giriloyo-ngaliyan/1.webp", angle: "Wide view — two linggas along the moss-covered grave border" },
    ],
    dimensions: { height: 38, width: 18, length: 18, estimated: true, note: "30–45 cm visible above ground." },
    research: {
      excavation:
        "No excavation; surface documentation only inside the public cemetery.",
      fieldResearch:
        "Recorded the dark-grey andesite material, blurred anatomical divisions, and hilltop setting of TPU Giriloyo.",
      interview:
        "Cemetery staff noted the stone predates all surrounding graves and is treated as a 'pusaka' (heirloom) marker.",
      analysis:
        "Highland placement in West Semarang suggests a sacred agricultural boundary or remnant of a collapsed minor shrine later absorbed into a communal cemetery.",
    },
    community: { name: "TPU Giriloyo Management", role: "Local community hub", phone: "0851 7329 6133" },
    credits: ["Field photography: SMAN 5 Semarang Research Team (18 Feb 2026)", BPK_REF, "Interview: TPU Giriloyo staff, Ngaliyan (2026)"],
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
    photos: [
      { src: "/images/sites/yoni-klentengsari-pedalangan/4.webp", angle: "Front view — tiered yoni with the arca pedestal behind, during measurement" },
      { src: "/images/sites/yoni-klentengsari-pedalangan/3.webp", angle: "Side view — moulded profile of the yoni body" },
      { src: "/images/sites/yoni-klentengsari-pedalangan/2.webp", angle: "Top-down detail — empty square lingga socket" },
      { src: "/images/sites/yoni-klentengsari-pedalangan/1.webp", angle: "Arca pedestal (lapik arca) — round statue base on a square plinth" },
    ],
    dimensions: { height: 55, width: 65, length: 65, estimated: true, note: "Square Javanese-type yoni; lingga missing." },
    research: {
      excavation:
        "No new excavation. The yoni and arca pedestal were relocated and preserved in the mosque courtyard; officially plaqued in 2017.",
      fieldResearch:
        "Documented the square yoni form, empty lingga socket, the separate lapik arca, and the 2017 preservation plaque.",
      interview:
        "Mosque administrators (takmir) and RW II residents described the stones as remnants of 'Candi Klentengsari' and confirmed offerings are still placed beneath the sheltering tree.",
      analysis:
        "The square yoni and lapik arca indicate a former Hindu-Buddhist shrine with a portable lingga and deity statue — a cosmic-union (lingga-yoni) site now preserved within an Islamic community space.",
    },
    community: { name: "Takmir Masjid Al-Hudda / RW II Pedalangan", role: "Local community hub", phone: "0851 7329 6133" },
    credits: ["Field photography: SMAN 5 Semarang Research Team (2026)", BPK_REF, "Plaque: Preservation of Candi Klentengsari Stones (30 Nov 2017)"],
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
    photos: [
      { src: "/images/sites/lingga-sukolilo-pleburan/4.webp", angle: "Front view — carved andesite stone (41 × 25 × 20 cm) beneath the old tree" },
      { src: "/images/sites/lingga-sukolilo-pleburan/2.webp", angle: "Wide view — candi-stone grave (3.4 m) with lingga headstones" },
      { src: "/images/sites/lingga-sukolilo-pleburan/1.webp", angle: "Top-down detail — small socketed stone (25 × 20 × 16 cm)" },
      { src: "/images/sites/lingga-sukolilo-pleburan/3.webp", angle: "Detail — temple masonry fragment (27 × 22 cm) on measuring board" },
    ],
    dimensions: { height: 41, width: 25, length: 20, estimated: false, note: "Measured on site: carved stone 41 cm high × 25 cm wide × 20 cm deep. Candi-stone grave 3.4 m long; small socketed stone 25 × 20 × 16 cm; masonry fragment 27 × 22 × 13 cm." },
    research: {
      excavation:
        "No excavation; the cemetery is active. Candi building stones are visible reused in the construction of two graves beside Kyai Sukolilo's tomb.",
      fieldResearch:
        "Mapped the distribution of lingga headstones and temple masonry fragments across the cemetery. On-site measurements: carved stone 41 × 25 × 20 cm; the candi-stone grave spans 3.4 m; a small socketed stone measures 25 × 20 × 16 cm and a loose masonry fragment 27 × 22 × 13 cm.",
      interview:
        "The tomb's caretaker recounted the legend of Kyai Sukolilo and the long-standing presence of 'candi stones' in the cemetery.",
      analysis:
        "High density of linggas plus authentic candi masonry classifies Sukolilo as a converted Mataram-era temple complex — the strongest urban-scale adaptive-reuse evidence in central Semarang.",
    },
    community: { name: "Juru Kunci Makam Kyai Sukolilo", role: "Local community hub", phone: "0851 7329 6133" },
    credits: ["Field photography & measurements: SMAN 5 Semarang Research Team (2026)", BPK_REF, "Interview: Caretaker of Kyai Sukolilo tomb, Pleburan (2026)"],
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
    photos: [
      { src: "/images/sites/yoni-don-bosco/1.webp", angle: "Front view — yoni on its tiered pedestal beside the school gate" },
      { src: "/images/sites/yoni-don-bosco/2.webp", angle: "Side view — kala-makara carving supporting the spout" },
      { src: "/images/sites/yoni-don-bosco/3.webp", angle: "Top-down detail — spout (cerat) and drainage channel" },
      { src: "/images/sites/yoni-don-bosco/4.webp", angle: "Rear detail — naga motif carved beneath the spout" },
    ],
    dimensions: { height: 78, width: 85, length: 130, estimated: false, note: "Length includes the spout (cerat)." },
    research: {
      excavation:
        "No excavation required — the yoni is a complete, above-ground artefact that has been relocated several times throughout history.",
      fieldResearch:
        "Full measurement taken (78 × 85 × 130 cm). Documented intact spout, complete body, kala-makara ornamentation, and the rare naga motif.",
      interview:
        "School staff explained the yoni's relocation history and its role as an educational object for students.",
      analysis:
        "Kala-makara carving style conclusively dates the yoni to the Majapahit era; its relocations mirror post-collapse practices of safeguarding sacred objects.",
    },
    community: { name: "SMA Don Bosco Semarang (School Office)", role: "Site custodian", phone: "0851 7329 6133" },
    credits: ["Field photography: SMAN 5 Semarang Research Team (16 Jan 2026)", BPK_REF, "Interview: SMA Don Bosco staff, Gajah Mungkur (2026)"],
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
    photos: photos("g", "e", "a", "c"),
    dimensions: { height: 60, width: 25, length: 12, estimated: true, note: "Headstone measured over white cloth drape." },
    research: {
      excavation:
        "No excavation; the graves are an active pilgrimage site protected inside a pendopo pavilion.",
      fieldResearch:
        "Documented the sun-motif carving on the headstone and the adjacent lingga, both draped in white cloth, and the stepped approach to the pendopo.",
      interview:
        "The site caretaker recounted the lineage of Mbah Nawawi and Mbah Asy'hari and the white-cloth tradition of respect for the deceased.",
      analysis:
        "The sun motif (surya Majapahit) is a strong Majapahit indicator; the paired lingga confirms long-term stratification of belief from Hindu-Buddhist to Islamic eras.",
    },
    community: { name: "Juru Kunci Makam Dowo, Sumurrejo", role: "Local community hub", phone: "0851 7329 6133" },
    credits: [TEAM_CREDIT, BPK_REF, "Interview: Makam Dowo caretaker, Sumurrejo (2026)"],
    brt: {
      corridor: "Corridor 7 (Unnes – Balaikota)",
      nearestStop: "Halte Sumurrejo / Unnes",
      walkDistance: "±800 m to Makam Dowo pendopo",
      fare: "IDR 3,500 (public) / IDR 1,000 (student)",
    },
  },
];

// ==== TEAM PROFILE — Founders, SMAN 5 Semarang ====
// Edit role / portfolio text freely. Add `linkedin: "handle"` or `age: 16` to show those fields.
export const teamMembers = [
  {
    id: 1,
    name: "Endrytta Azra Ghaisani Firzanah",
    role: "Project Coordinator · Web Engineer",
    school: "SMA Negeri 5 Semarang",
    portfolio:
      "Coordinates the team's operational workflow so every project phase runs systematically, and helps build and optimise the website's technical features for digital ODCB documentation.",
    photo: "/images/team/endrytta.webp",
    contact: { email: "endryttaazra@gmail.com", instagram: "@ndrytta" },
  },
  {
    id: 2,
    name: "Ratu Breanna Andranetta Angel",
    role: "Researcher · Content Manager",
    school: "SMA Negeri 5 Semarang",
    portfolio:
      "Collects, reviews and compiles historical and cultural data on Semarang's ODCB to ensure accuracy, and shapes the storytelling and educational content across the website and social media.",
    photo: "/images/team/ratu.webp",
    contact: { email: "andranetta0407@gmail.com", instagram: "@andranettaangel" },
  },
  {
    id: 3,
    name: "Roroayu Amyra Jasmine",
    role: "Partnership Coordinator · Networking Coordinator",
    school: "SMA Negeri 5 Semarang",
    portfolio:
      "Builds partnerships with institutions, communities and schools to extend the project's reach, and leads public relations, presentations and public engagement through effective speaking and diplomacy.",
    photo: "/images/team/roroayu.webp",
    contact: { email: "amyrajsmn@gmail.com", instagram: "@amyrajsmn_" },
  },
  {
    id: 4,
    name: "Starla Venuzuela Maharany",
    role: "Project Leader · Web Developer",
    school: "SMA Negeri 5 Semarang",
    portfolio:
      "Leads the team's overall workflow and project strategy so every ODCB documentation stage runs smoothly and on time, and designs and builds the main website platform for documenting and publishing Semarang's ODCB data.",
    photo: "/images/team/starla.webp",
    contact: { email: "sherryn.berlin@gmail.com", instagram: "@blairwaldorf.star" },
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

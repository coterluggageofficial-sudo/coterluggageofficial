export interface ProductColorVariant {
  id: string;
  name: string;
  hex: string;
  /** Path gambar utama (menggunakan aset terlampir; dapat diganti ke /images/<nama>.png secara manual) */
  image: string;
  /** Jalur default konvensi manual di folder public/images/ */
  manualPathHint: string;
  figcaption: string;
  alt: string;
  accentRing: string;
}

export interface ProductSpecItem {
  label: string;
  value: string;
}

export interface ProductSeries {
  id: 'premium' | 'exclusive';
  seriesCode: string;
  name: string;
  subtitle: string;
  tagline: string;
  priceDisplay: string;
  priceNumeric: number;
  summary: string;
  highlights: string[];
  specs: ProductSpecItem[];
  dimensionsCm: {
    height: number;
    width: number;
    depth: number;
    weightKg: number;
    capacityLiters: number;
  };
  variants: ProductColorVariant[];
}

export interface TechFeatureItem {
  id: string;
  index: string;
  title: string;
  captionTitle: string;
  seriesApplicability: string;
  description: string;
  technicalNote: string;
  imageAlt: string;
  iconKey: 'maps' | 'handlebar' | 'usbc' | 'battery';
}

export interface ComparisonRow {
  aspect: string;
  premium: string;
  exclusive: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface TrustPolicyModalData {
  id: 'warranty' | 'shipping' | 'iata';
  title: string;
  subtitle: string;
  sections: {
    heading: string;
    points: string[];
  }[];
  footerNote: string;
}

export interface QuizQuestion {
  id: 'travelStyle' | 'mobilityNeed' | 'colorMood';
  stepNumber: number;
  question: string;
  helper: string;
  options: {
    id: string;
    label: string;
    detail: string;
  }[];
}

export const BRAND_INFO = {
  brandName: 'COTER',
  fullBrandName: 'Coter Luggage Official',
  tagline: 'SMART LUGGAGE. SMARTER JOURNEY.',
  eyebrow: 'COTER LUGGAGE OFFICIAL INDONESIA',
  logoPath: '/assets/aistudio/logo-coter.png_766fd2f6.jpeg',
  logoManualHint: '/images/logo-coter.png',
  logoAlt: 'Logo Coter Luggage Official',
  whatsappNumber: '6289525919988',
  whatsappDisplay: '0895-2591-9988',
  instagramUrl: 'https://www.instagram.com/coter.luggage.official?bqrl=b3Q5dW96OTY4cTRy',
  tiktokUrl: 'https://www.tiktok.com/@coter.luggage?_r=1&_t=ZS-9Bh4KqzJYWK',
  email: 'coter.luggage.official@gmail.com',
  location: 'Karawang & Pengiriman Seluruh Indonesia',
};

export const HERO_DATA = {
  eyebrow: 'COTER SMART LUGGAGE INDONESIA',
  headline: 'SMART LUGGAGE. SMARTER JOURNEY.',
  subheadline:
    'Inovasi koper pintar masa depan dengan layar navigasi Maps 6 inci dan teknologi skuter elektrik otomatis untuk pengalaman perjalanan berkelas tanpa hambatan.',
  comparisonImage: '/assets/aistudio/coter-comparison-hero.png_2d839e0e.jpeg',
  comparisonImageManualHint: '/images/coter-comparison-hero.png',
  comparisonFigcaption:
    'Koleksi Resmi COTER Smart Luggage: Seri Premium & Seri Exclusive',
  comparisonAlt:
    'Perbandingan resmi Coter Smart Luggage Indonesia antara COTER Premium koper pintar layar GPS Maps 6 inci dan COTER Exclusive koper elektrik motor mini aman kabin pesawat IATA',
  primaryCtaLabel: 'Konsultasi & Pesan via WhatsApp',
  secondaryCtaLabel: 'Pilih Varian Koper',
  keyMetrics: [
    { label: 'Layar Pintar', value: '6.0"', detail: '14 × 8 cm Maps Display' },
    { label: 'Regulasi Kabin', value: '≤ 100 Wh', detail: 'Removable IATA Battery' },
    { label: 'Varian Koleksi', value: '2 Seri', detail: '7 Pilihan Warna Resmi' },
    { label: 'Garansi Resmi', value: '1 Tahun', detail: 'Servis & Suku Cadang Indonesia' },
  ],
};

export const PRODUCTS: ProductSeries[] = [
  {
    id: 'premium',
    seriesCode: 'SERI 01',
    name: 'COTER Premium Series',
    subtitle: 'Smart Luggage with Maps',
    tagline: 'Koper pelacak GPS Maps terintegrasi untuk mobilitas elegan',
    priceDisplay: 'Rp 4.950.000',
    priceNumeric: 4950000,
    summary:
      'Dirancang untuk traveler modern yang mengutamakan navigasi cepat di terminal bandara tanpa harus terus memegang ponsel. Dilengkapi layar Maps 6 inci jernih, tombol kontrol fisik presisi, serta port USB-C pengisian daya darurat.',
    highlights: [
      'Layar Maps 6" (14 × 8 cm) terintegrasi di bodi depan',
      'Tombol kontrol fisik responsif (Power, Home, Back, Maps)',
      'Port USB-C fast-charging & indikator status baterai LED',
      'Roda 360° dual-spinner senyap & rangka polikarbonat ringan',
    ],
    specs: [
      { label: 'Fungsi Utama', value: 'Koper Tarik / Dorong Pintar' },
      { label: 'Layar Navigasi', value: '6 Inci (14 × 8 cm) Full Color Maps' },
      { label: 'Kontrol Bodi', value: 'Power, Home, Back & Quick Maps' },
      { label: 'Daya & Port', value: 'USB-C Out + Indikator Baterai LED' },
      { label: 'Kabin Pesawat', value: 'Aman Kabin (Ukuran 20" Standar IATA)' },
    ],
    dimensionsCm: {
      height: 55,
      width: 36,
      depth: 24,
      weightKg: 4.1,
      capacityLiters: 38,
    },
    variants: [
      {
        id: 'hitam',
        name: 'Hitam',
        hex: '#18181B',
        image: '/assets/aistudio/coter-premium-hitam.png_18fa6a13.jpeg',
        manualPathHint: '/images/coter-premium-hitam.png',
        figcaption: 'COTER Premium Series — Warna Hitam (Smart Luggage with Maps)',
        alt: 'Coter Luggage koper pintar COTER Premium Series warna Hitam dengan layar navigasi GPS Maps 6 inci dan roda 360 derajat senyap',
        accentRing: 'ring-zinc-300',
      },
      {
        id: 'navy',
        name: 'Biru Navy',
        hex: '#1E3A5F',
        image: '/assets/aistudio/coter-premium-navy.png_91ee4b50.jpeg',
        manualPathHint: '/images/coter-premium-navy.png',
        figcaption: 'COTER Premium Series — Warna Biru Navy (Smart Luggage with Maps)',
        alt: 'Coter Smart Luggage koper pintar COTER Premium Series warna Biru Navy layar GPS Maps aman kabin pesawat IATA',
        accentRing: 'ring-sky-400',
      },
      {
        id: 'silver',
        name: 'Abu Silver',
        hex: '#C0C5CE',
        image: '/assets/aistudio/coter-premium-silver.png_3b540600.jpeg',
        manualPathHint: '/images/coter-premium-silver.png',
        figcaption: 'COTER Premium Series — Warna Abu Silver (Smart Luggage with Maps)',
        alt: 'Koper pintar Coter Luggage COTER Premium Series warna Abu Silver metalik dengan layar Maps 6 inci dan port USB-C',
        accentRing: 'ring-slate-200',
      },
      {
        id: 'pink',
        name: 'Soft Pink',
        hex: '#F4C2C2',
        image: '/assets/aistudio/coter-premium-pink.png_0d1d4a2c.jpeg',
        manualPathHint: '/images/coter-premium-pink.png',
        figcaption: 'COTER Premium Series — Warna Soft Pink (Smart Luggage with Maps)',
        alt: 'Coter Smart Luggage koper pintar COTER Premium Series warna Soft Pink elegan dengan layar pelacak GPS Maps',
        accentRing: 'ring-rose-200',
      },
      {
        id: 'yellow',
        name: 'Soft Yellow',
        hex: '#FACC15',
        image: '/assets/aistudio/coter-premium-yellow.png_d883d53e.jpeg',
        manualPathHint: '/images/coter-premium-yellow.png',
        figcaption: 'COTER Premium Series — Warna Soft Yellow (Smart Luggage with Maps)',
        alt: 'Koper pintar COTER Premium Series warna Soft Yellow dari Coter Luggage dengan fitur GPS Maps 6 inci',
        accentRing: 'ring-amber-300',
      },
    ],
  },
  {
    id: 'exclusive',
    seriesCode: 'SERI 02',
    name: 'COTER Exclusive Series',
    subtitle: 'Rideable Smart Luggage',
    tagline: 'Koper elektrik motor mini yang dapat dikendarai langsung di bandara',
    priceDisplay: 'Rp 8.950.000',
    priceNumeric: 8950000,
    summary:
      'Terobosan mobilitas eksekutif: koper elektrik bertenaga motor senyap yang berubah menjadi skuter mini nyaman dalam sekejap. Dilengkapi setang kendali akselerasi & rem presisi, layar Maps 6 inci, jok ergonomis, lampu LED vertikal, dan baterai removable ≤ 100 Wh yang memenuhi regulasi kabin pesawat IATA.',
    highlights: [
      'Koper elektrik motor mini otomatis (kecepatan hingga 13 km/jam)',
      'Setang kontrol terintegrasi dengan tuas akselerasi & pengereman aman',
      'Kursi ergonomis empuk dengan struktur penopang beban hingga 110 kg',
      'Baterai Removable ≤ 100 Wh — lepas cepat dalam hitungan detik untuk kabin IATA',
    ],
    specs: [
      { label: 'Fungsi Utama', value: 'Koper Elektrik Bisa Dikendarai (Motor Mini)' },
      { label: 'Layar Navigasi', value: '6 Inci (14 × 8 cm) di Konsol Setang' },
      { label: 'Kendali & Jok', value: 'Setang Akselerasi/Rem + Kursi Ergonomis' },
      { label: 'Sistem Baterai', value: 'Removable Lithium ≤ 100 Wh (IATA Compliant)' },
      { label: 'Aksen Eksterior', value: 'Lampu Indikator LED Vertikal & Bodi Kokoh' },
    ],
    dimensionsCm: {
      height: 55,
      width: 36,
      depth: 25,
      weightKg: 9.4,
      capacityLiters: 28,
    },
    variants: [
      {
        id: 'burgundy',
        name: 'Deep Burgundy',
        hex: '#581C38',
        image: '/assets/aistudio/coter-exclusive-burgundy.png_c02202d4.jpeg',
        manualPathHint: '/images/coter-exclusive-burgundy.png',
        figcaption: 'COTER Exclusive Series — Warna Deep Burgundy (Motorized Smart Luggage)',
        alt: 'COTER Exclusive Series warna Deep Burgundy koper elektrik motor mini dari Coter Smart Luggage dengan jok ergonomis, lampu LED, dan baterai removable aman kabin IATA',
        accentRing: 'ring-rose-400',
      },
      {
        id: 'grey',
        name: 'Graphite Grey',
        hex: '#4B5563',
        image: '/assets/aistudio/coter-exclusive-grey.png_87ce19dd.jpeg',
        manualPathHint: '/images/coter-exclusive-grey.png',
        figcaption: 'COTER Exclusive Series — Warna Graphite Grey (Motorized Smart Luggage)',
        alt: 'COTER Exclusive Series warna Graphite Grey koper elektrik pintar yang bisa dikendarai dengan setang kemudi, layar Maps 6 inci, dan baterai kabin IATA',
        accentRing: 'ring-slate-300',
      },
    ],
  },
];

export const TECH_FEATURES: TechFeatureItem[] = [
  {
    id: 'tech-maps',
    index: '01',
    title: 'Layar Maps 6" (14 × 8 cm)',
    captionTitle: 'Modul Layar Navigasi Maps 6 Inci & Pelacak GPS Real-Time',
    seriesApplicability: 'Tersedia di Seri Premium & Exclusive',
    description:
      'Navigasi rute terminal bandara, peta area transit, dan pelacakan lokasi koper secara real-time langsung terlihat di panel layar beresolusi tinggi tanpa perlu membuka ponsel di tengah keramaian.',
    technicalNote: 'Dimensi panel 14 × 8 cm · Anti-glare coating · Sinkronisasi GPS cerdas',
    imageAlt: 'Detail teknologi layar Maps 6 inci koper pelacak GPS Maps COTER Smart Luggage',
    iconKey: 'maps',
  },
  {
    id: 'tech-handlebar',
    index: '02',
    title: 'Setang Kontrol & Kursi Ergonomis',
    captionTitle: 'Sistem Kemudi Akselerasi, Rem Presisi & Dudukan Ergonomis',
    seriesApplicability: 'Eksklusif pada COTER Exclusive Series',
    description:
      'Kendalikan laju perjalanan Anda dengan tuas akselerasi responsif dan sistem pengereman elektronik yang halus. Kursi berlapis busa kepadatan tinggi menopang postur tubuh dengan nyaman saat melintasi koridor terminal panjang.',
    technicalNote: 'Rangka 6-Series Aviation-Grade Aluminum Alloy · Kapasitas beban 110 kg · Lampu LED samping',
    imageAlt: 'Detail setang kontrol akselerasi rem dan kursi ergonomis koper elektrik motor mini COTER Exclusive',
    iconKey: 'handlebar',
  },
  {
    id: 'tech-usbc',
    index: '03',
    title: 'Port USB-C & Tombol Kontrol Intuitif',
    captionTitle: 'Panel Tombol Fisik Cepat & Port Pengisian Daya USB-C',
    seriesApplicability: 'Eksklusif pada COTER Premium Series',
    description:
      'Akses menu peta, beranda, dan penguncian layar melalui empat tombol taktil presisi (Power, Home, Back, Maps). Port USB-C terintegrasi menjaga daya smartphone dan tablet tetap penuh sebelum lepas landas.',
    technicalNote: 'Output USB-C Fast Charge · Indikator bar baterai LED real-time',
    imageAlt: 'Port USB-C dan tombol kontrol fisik Power Home Back Maps pada Coter Luggage Seri Premium',
    iconKey: 'usbc',
  },
  {
    id: 'tech-battery',
    index: '04',
    title: 'Baterai Removable ≤ 100 Wh',
    captionTitle: 'Baterai Modular Lepas-Cepat Standar Kabin Pesawat IATA',
    seriesApplicability: 'Standar Keselamatan Penerbangan Internasional',
    description:
      'Dirancang khusus mengikuti pedoman keselamatan maskapai sipil internasional (IATA Dangerous Goods Regulations). Modul baterai lithium berkapasitas di bawah 100 Wh dapat dilepas tanpa alat hanya dalam hitungan detik saat pemeriksaan X-Ray.',
    technicalNote: 'Kapasitas ≤ 100 Wh · Sistem penguncian quick-release · Aman masuk kabin',
    imageAlt: 'Baterai removable di bawah 100 Wh pada koper pintar aman kabin pesawat IATA Coter Smart Luggage',
    iconKey: 'battery',
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    aspect: 'Fungsi Utama',
    premium: 'Koper Pintar Tarik & Dorong (360° Silent Wheels)',
    exclusive: 'Koper Elektrik Bisa Dikendarai (Skuter Motor Mini Otomatis)',
  },
  {
    aspect: 'Layar Navigasi Pintar',
    premium: 'Layar Maps 6" (14 × 8 cm) di Bodi Depan',
    exclusive: 'Layar Maps 6" (14 × 8 cm) di Konsol Setang Kemudi',
  },
  {
    aspect: 'Sistem Kontrol',
    premium: 'Tombol Fisik (Power, Home, Back, Maps) + Port USB-C',
    exclusive: 'Setang Kontrol (Tuas Akselerasi & Rem) + Kursi Ergonomis',
  },
  {
    aspect: 'Sistem Baterai & Kabin',
    premium: 'Baterai Power Module USB-C (Aman Kabin Pesawat IATA)',
    exclusive: 'Baterai Removable ≤ 100 Wh (Lepas Cepat untuk Kabin IATA)',
  },
  {
    aspect: 'Pilihan Warna Resmi',
    premium: '5 Warna (Hitam, Biru Navy, Abu Silver, Soft Pink, Soft Yellow)',
    exclusive: '2 Warna (Deep Burgundy, Graphite Grey)',
  },
  {
    aspect: 'Kapasitas & Dimensi',
    premium: '38 Liter · 55 × 36 × 24 cm · Berat 4,1 kg',
    exclusive: '28 Liter · 55 × 36 × 25 cm · Berat 9,4 kg (Beban hingga 110 kg)',
  },
  {
    aspect: 'Rekomendasi Penggunaan',
    premium: 'Traveler harian, business trip ringkas, dan mobilitas stylish',
    exclusive: 'Eksekutif, perjalanan internasional transit jauh, dan kenyamanan berkendara',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-maps',
    category: 'Navigasi Pintar',
    question: 'Bagaimana cara kerja layar Maps 6 inci pada koper pintar COTER?',
    answer:
      'Layar Maps berukuran 6 inci (14 × 8 cm) terhubung secara nirkabel dengan perangkat pintar Anda untuk menampilkan petunjuk arah menuju gate keberangkatan, area lounge, maupun titik lokasi koper secara real-time. Di Seri Premium layar tertanam rapi di bodi depan dengan tombol fisik cepat, sedangkan di Seri Exclusive layar berada langsung di konsol setang kemudi agar mudah dipantau saat berkendara.',
  },
  {
    id: 'faq-iata',
    category: 'Keamanan Penerbangan',
    question: 'Apakah COTER aman dibawa masuk ke dalam kabin pesawat dan bagaimana cara melepas baterai ≤ 100 Wh saat X-Ray?',
    answer:
      'Ya, kedua seri Coter Smart Luggage dirancang sesuai regulasi dimensi kabin dan standar keselamatan baterai IATA (≤ 100 Wh). Khusus pada COTER Exclusive Series, baterai terletak pada slot modular samping dengan mekanisme quick-release: cukup tekan pengait pengunci dan tarik modul baterai dalam waktu kurang dari 5 detik untuk diletakkan di baki pemeriksaan X-Ray atau dibawa ke kabin terpisah bila diminta petugas maskapai.',
  },
  {
    id: 'faq-brake',
    category: 'Keselamatan Berkendara',
    question: 'Seberapa aman sistem pengereman dan kendali motor mini pada COTER Exclusive Series?',
    answer:
      'COTER Exclusive Series menggunakan sistem pengereman elektronik terpadu pada setang kiri dan kontrol akselerasi bertahap pada setang kanan sehingga koper tidak langsung menyentak saat digas. Kecepatan maksimum dikalibrasi aman untuk area publik indoor (hingga 13 km/jam) dengan pusat gravitasi rendah, roda motor bertorsi stabil, dan lampu LED vertikal agar tetap terlihat jelas di area terminal.',
  },
  {
    id: 'faq-shipping',
    category: 'Pengiriman',
    question: 'Apakah Coter Luggage melayani pengiriman ke seluruh Indonesia dengan aman?',
    answer:
      'Kami melayani pengiriman aman dari pusat operasional Karawang, Jawa Barat ke seluruh kota di Indonesia menggunakan kemasan pelindung berlapis (double-wall box & foam guard) serta asuransi pengiriman penuh. Pemesanan area Karawang & Jabodetabek juga mendukung opsi pengiriman instan/kurir khusus setelah konfirmasi melalui WhatsApp resmi COTER.',
  },
  {
    id: 'faq-warranty',
    category: 'Layanan Purna Jual',
    question: 'Apa saja cakupan Garansi Resmi 1 Tahun dari COTER Indonesia?',
    answer:
      'Setiap unit COTER Premium dan COTER Exclusive mendapatkan Garansi Resmi 1 Tahun yang mencakup modul layar Maps 6 inci, papan sirkuit pengisian USB-C, motor penggerak elektrik (Seri Exclusive), serta mekanisme roda dan handle teleskopik akibat cacat produksi.',
  },
];

export const TRUST_POLICIES: Record<'warranty' | 'shipping' | 'iata', TrustPolicyModalData> = {
  warranty: {
    id: 'warranty',
    title: 'Garansi Resmi 1 Tahun COTER Indonesia',
    subtitle: 'Perlindungan menyeluruh untuk investasi perjalanan pintar Anda.',
    sections: [
      {
        heading: 'Cakupan Garansi Komponen Elektronik & Mekanik',
        points: [
          'Garansi 12 bulan sejak tanggal penerimaan barang untuk modul layar Maps 6 inci, sistem kontrol tombol/setang, port USB-C, dan motor elektrik (Seri Exclusive).',
          'Cakupan garansi mekanik meliputi sistem pengunci TSA, handle teleskopik aluminium, dan bearing roda 360 derajat terhadap cacat pabrikan.',
          'Dukungan konsultasi teknis langsung melalui WhatsApp Official COTER (0895-2591-9988) dengan layanan suku cadang resmi.',
        ],
      },
      {
        heading: 'Ketentuan Klaim Mudah',
        points: [
          'Cukup sertakan nomor seri unit dan bukti transaksi/percakapan pemesanan resmi.',
          'Garansi tidak berlaku untuk kerusakan akibat benturan ekstrem pihak ketiga, modifikasi kelistrikan non-resmi, atau perendaman air penuh.',
        ],
      },
    ],
    footerNote: 'Layanan purna jual resmi Coter Luggage Indonesia.',
  },
  shipping: {
    id: 'shipping',
    title: 'Kebijakan Pengiriman Aman Seluruh Indonesia',
    subtitle: 'Standar pengemasan protektif untuk perangkat elektronik & baterai modular.',
    sections: [
      {
        heading: 'Standar Pengemasan & Inspeksi Pra-Kirim',
        points: [
          'Setiap unit koper pintar melewati 12 titik pemeriksaan QC (layar Maps, respons setang/tombol, fungsi roda, dan voltase baterai) sebelum dikemas.',
          'Dikirim menggunakan kardus double-wall berpelindung sudut foam untuk menjaga bodi polikarbonat bebas goresan selama transit.',
        ],
      },
      {
        heading: 'Asuransi & Estimasi Pengiriman',
        points: [
          'Pengiriman luar pulau menggunakan jalur kargo resmi berizin pengangkutan baterai ≤ 100 Wh (UN3481 compliant).',
          'Nomor resi pelacakan dikirimkan langsung ke WhatsApp Anda di hari yang sama setelah unit diserahkan ke ekspedisi.',
        ],
      },
    ],
    footerNote: 'Untuk permintaan pengiriman instan Jabodetabek, hubungi WhatsApp resmi kami.',
  },
  iata: {
    id: 'iata',
    title: 'Panduan Regulasi Baterai Penerbangan IATA',
    subtitle: 'Bepergian tenang melewati pemeriksaan X-Ray dan gerbang maskapai internasional.',
    sections: [
      {
        heading: 'Kepatuhan Kapasitas ≤ 100 Wh',
        points: [
          'Sesuai ketentuan International Air Transport Association (IATA), baterai lithium-ion portabel dengan kapasitas hingga 100 Wh diizinkan untuk dibawa ke dalam kabin pesawat.',
          'Kapasitas baterai COTER berada di bawah ambang batas 100 Wh dan memiliki label spesifikasi resmi tercetak permanen pada bodi modul baterai.',
        ],
      },
      {
        heading: 'Prosedur Praktis di Bandara',
        points: [
          'Saat melewati pemeriksaan keamanan X-Ray, lepaskan modul baterai removable COTER Exclusive dalam 3 detik menggunakan tuas quick-release.',
          'Bila koper harus masuk bagasi tercatat (checked baggage), pastikan baterai dilepas dan dibawa bersama Anda di tas tangan kabin.',
        ],
      },
    ],
    footerNote: 'Selalu konfirmasikan kebijakan spesifik maskapai tujuan Anda sebelum keberangkatan.',
  },
};

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'travelStyle',
    stepNumber: 1,
    question: 'Bagaimana pola perjalanan Anda yang paling sering dilakukan?',
    helper: 'Pilih gaya mobilitas yang paling menggambarkan agenda Anda.',
    options: [
      {
        id: 'executive',
        label: 'Penerbangan Jarak Jauh & Transit Besar',
        detail: 'Sering berpindah antar terminal luas dengan waktu koneksi singkat.',
      },
      {
        id: 'efficient',
        label: 'Perjalanan Bisnis Cepat & Ringkas',
        detail: 'Mengutamakan koper ringan yang lincah ditarik dan mudah masuk kabin.',
      },
    ],
  },
  {
    id: 'mobilityNeed',
    stepNumber: 2,
    question: 'Fitur pintar apa yang paling membantu Anda di bandara?',
    helper: 'Tentukan prioritas teknologi yang paling ingin Anda rasakan.',
    options: [
      {
        id: 'rideable',
        label: 'Bisa Dikendarai Layaknya Skuter Mini',
        detail: 'Menghemat tenaga berjalan jauh sambil tetap memantau rute di setang.',
      },
      {
        id: 'maps_pull',
        label: 'Layar Maps 6" & Port USB-C Praktis',
        detail: 'Kapasitas kabin maksimal 38L dengan navigasi peta dan daya gadget penuh.',
      },
    ],
  },
  {
    id: 'colorMood',
    stepNumber: 3,
    question: 'Nuansa warna mana yang paling merepresentasikan karakter Anda?',
    helper: 'Kami akan mencocokkan rekomendasi seri dengan warna terbaiknya.',
    options: [
      {
        id: 'bold_luxury',
        label: 'Elegan Gelap & Berwibawa',
        detail: 'Hitam pekat, Biru Navy, Deep Burgundy, atau Graphite Grey.',
      },
      {
        id: 'expressive_bright',
        label: 'Ikonik Cerah & Kontemporer',
        detail: 'Abu Silver metalik, Soft Pink, atau Soft Yellow yang mencuri perhatian.',
      },
    ],
  },
];

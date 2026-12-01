import { BRAND_INFO, PRODUCTS, type ProductSeries } from '../data/coterData';

export interface QuizAnswers {
  travelStyle: string;
  mobilityNeed: string;
  colorMood: string;
}

export interface QuizRecommendation {
  series: ProductSeries;
  recommendedColorName: string;
  recommendedColorId: string;
  reason: string;
  whatsappUrl: string;
}

export type SmartDisplayMode = 'navigation' | 'gps' | 'battery';

export interface SmartDisplayModeData {
  mode: SmartDisplayMode;
  title: string;
  badgeText: string;
  primaryMetricLabel: string;
  primaryMetricValue: string;
  secondaryMetricLabel: string;
  secondaryMetricValue: string;
  statusLine: string;
  routeTitle: string;
  routeEta: string;
}

export type SmartFitScenario = 'cabin' | 'rider';

export interface SmartFitMetrics {
  scenario: SmartFitScenario;
  riderHeightCm: number;
  cabinLimitCm: { height: number; width: number; depth: number };
  premiumClearanceStatus: string;
  exclusiveClearanceStatus: string;
  riderPostureLabel: string;
  seatToHandleDistanceCm: number;
  comfortScoreText: string;
}

/**
 * Generates an official WhatsApp API link pre-filled with the chosen COTER series and color.
 */
export function buildWhatsAppUrl(
  seriesName?: string,
  colorName?: string,
  customNote?: string
): string {
  const baseUrl = `https://wa.me/${BRAND_INFO.whatsappNumber}`;
  let message = 'Halo Tim COTER Smart Luggage, saya tertarik untuk konsultasi dan pemesanan.';

  if (seriesName && colorName) {
    message = `Halo Tim COTER, saya ingin konsultasi & memesan ${seriesName} warna ${colorName}. Mohon informasi ketersediaan stok dan pengiriman.`;
  } else if (seriesName) {
    message = `Halo Tim COTER, saya ingin konsultasi mengenai ${seriesName}.`;
  }

  if (customNote) {
    message += ` (${customNote})`;
  }

  return `${baseUrl}?text=${encodeURIComponent(message)}`;
}

/**
 * Computes a deterministic recommendation from the 3-step Smart Travel Quiz.
 */
export function getSmartQuizRecommendation(answers: QuizAnswers): QuizRecommendation {
  const wantsExclusive =
    answers.mobilityNeed === 'rideable' ||
    (answers.travelStyle === 'executive' && answers.mobilityNeed !== 'maps_pull');

  const premiumSeries = PRODUCTS.find((p) => p.id === 'premium') ?? PRODUCTS[0];
  const exclusiveSeries = PRODUCTS.find((p) => p.id === 'exclusive') ?? PRODUCTS[1];

  if (wantsExclusive) {
    const colorId = answers.colorMood === 'expressive_bright' ? 'burgundy' : 'grey';
    const variant =
      exclusiveSeries.variants.find((v) => v.id === colorId) ?? exclusiveSeries.variants[0];

    return {
      series: exclusiveSeries,
      recommendedColorName: variant.name,
      recommendedColorId: variant.id,
      reason:
        'Berdasarkan kebutuhan transit Anda, COTER Exclusive Series adalah pilihan paling tepat. Anda mendapatkan kenyamanan berkendara motor mini otomatis di terminal luas, setang kontrol responsif, layar Maps 6 inci, serta baterai removable ≤ 100 Wh yang aman masuk kabin IATA.',
      whatsappUrl: buildWhatsAppUrl(
        exclusiveSeries.name,
        variant.name,
        'Rekomendasi Smart Travel Quiz'
      ),
    };
  }

  const premiumColorId = answers.colorMood === 'expressive_bright' ? 'silver' : 'navy';
  const variant =
    premiumSeries.variants.find((v) => v.id === premiumColorId) ?? premiumSeries.variants[0];

  return {
    series: premiumSeries,
    recommendedColorName: variant.name,
    recommendedColorId: variant.id,
    reason:
      'Gaya perjalanan Anda sangat cocok dengan COTER Premium Series. Bobot ringan 4,1 kg dengan kapasitas lapang 38 liter memudahkan mobilitas cepat, ditemani layar navigasi Maps 6 inci dan port pengisian USB-C.',
    whatsappUrl: buildWhatsAppUrl(
      premiumSeries.name,
      variant.name,
      'Rekomendasi Smart Travel Quiz'
    ),
  };
}

/**
 * Returns structured interactive telemetry for the 6-inch Smart Display Simulator.
 */
export function getSmartDisplayModeData(mode: SmartDisplayMode): SmartDisplayModeData {
  switch (mode) {
    case 'navigation':
      return {
        mode: 'navigation',
        title: 'Mode Navigasi Bandara',
        badgeText: 'GATE G12 · TERMINAL 3',
        primaryMetricLabel: 'Jarak Ke Gate',
        primaryMetricValue: '380 m',
        secondaryMetricLabel: 'Estimasi Tiba',
        secondaryMetricValue: '2 mnt (Ride) / 5 mnt',
        statusLine: 'Rute tercepat via Koridor B · Bebas antrean eskalator',
        routeTitle: 'Check-In Island D → Gate G12 Internasional',
        routeEta: 'Tiba pukul 10:42 WIB',
      };
    case 'gps':
      return {
        mode: 'gps',
        title: 'Mode Pelacakan GPS',
        badgeText: 'SINYAL AKTIF · AKURASI 1.8m',
        primaryMetricLabel: 'Koordinat Koper',
        primaryMetricValue: '6.1256° S, 106.6559° E',
        secondaryMetricLabel: 'Radius Pengaman',
        secondaryMetricValue: 'Terhubung (3 m)',
        statusLine: 'Anti-Lost Proximity aktif · Posisi tersinkronisasi ke ponsel',
        routeTitle: 'Bandara Internasional Soekarno-Hatta · Area Lounge',
        routeEta: 'Pembaruan real-time',
      };
    case 'battery':
      return {
        mode: 'battery',
        title: 'Cek Baterai & Kunci',
        badgeText: 'IATA COMPLIANT · ≤ 100 Wh',
        primaryMetricLabel: 'Daya Baterai Modular',
        primaryMetricValue: '96% (92.4 Wh)',
        secondaryMetricLabel: 'Kunci Biometrik & TSA',
        secondaryMetricValue: 'Terkunci Aman',
        statusLine: 'Baterai siap dilepas cepat saat pemeriksaan X-Ray kabin',
        routeTitle: 'Sistem Daya & Penguncian Terverifikasi',
        routeEta: 'Sisa jarak tempuh ± 9.6 km',
      };
  }
}

/**
 * Calculates visual proportion and cabin clearance metrics for the Smart Fit Visualizer.
 */
export function calculateSmartFitMetrics(
  scenario: SmartFitScenario,
  riderHeightCm: number
): SmartFitMetrics {
  const clampedHeight = Math.min(185, Math.max(155, Math.round(riderHeightCm)));
  const cabinLimitCm = { height: 56, width: 36, depth: 25 };

  // Seat to handlebar ergonomic reach scales gently for visualization feedback
  const seatToHandleDistanceCm = Math.round(44 + (clampedHeight - 155) * 0.12);

  let riderPostureLabel = 'Posisi Tegak Seimbang';
  let comfortScoreText = 'Sangat Nyaman — Jarak setang dan sudut lutut ideal.';

  if (clampedHeight < 163) {
    riderPostureLabel = 'Posisi Kompak Stabil';
    comfortScoreText = 'Ideal untuk postur 155–162 cm dengan pijakan kaki sejajar alami.';
  } else if (clampedHeight > 177) {
    riderPostureLabel = 'Posisi Eksekutif Tinggi';
    comfortScoreText = 'Ruang lutut tetap lega dengan setang teleskopik terangkat optimal.';
  }

  return {
    scenario,
    riderHeightCm: clampedHeight,
    cabinLimitCm,
    premiumClearanceStatus: 'Lolos Kabin Standar IATA (55 × 36 × 24 cm)',
    exclusiveClearanceStatus: 'Lolos Kabin Standar IATA (55 × 36 × 25 cm · Baterai ≤ 100 Wh dilepas)',
    riderPostureLabel,
    seatToHandleDistanceCm,
    comfortScoreText,
  };
}

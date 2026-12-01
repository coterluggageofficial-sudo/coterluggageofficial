import { useState } from 'react';
import {
  ArrowLeft,
  BatteryCharging,
  Compass,
  Lock,
  MapPin,
  MessageCircle,
  Plane,
  RotateCcw,
  Ruler,
  Sparkles,
} from 'lucide-react';
import { PRODUCTS, QUIZ_QUESTIONS } from '../data/coterData';
import {
  calculateSmartFitMetrics,
  getSmartDisplayModeData,
  getSmartQuizRecommendation,
  type QuizAnswers,
  type SmartDisplayMode,
  type SmartFitScenario,
} from '../utils/coterLogic';
import { ResilientImage } from './ResilientImage';

export function InteractiveLabSection() {
  // 1. Interactive 6-inch Smart Display Simulator state
  const [displayMode, setDisplayMode] = useState<SmartDisplayMode>('navigation');
  const displayData = getSmartDisplayModeData(displayMode);

  // 2. Smart Fit Visualizer state
  const [fitScenario, setFitScenario] = useState<SmartFitScenario>('cabin');
  const [riderHeightCm, setRiderHeightCm] = useState<number>(172);
  const fitMetrics = calculateSmartFitMetrics(fitScenario, riderHeightCm);

  // 3. Smart Travel Quiz state
  const [quizStep, setQuizStep] = useState<number>(0);
  const [quizAnswers, setQuizAnswers] = useState<QuizAnswers>({
    travelStyle: '',
    mobilityNeed: '',
    colorMood: '',
  });
  const [quizCompleted, setQuizCompleted] = useState<boolean>(false);

  const currentQuestion = QUIZ_QUESTIONS[quizStep];
  const quizRecommendation = quizCompleted
    ? getSmartQuizRecommendation(quizAnswers)
    : null;

  const handleSelectQuizOption = (questionId: keyof QuizAnswers, optionId: string) => {
    const updated = { ...quizAnswers, [questionId]: optionId };
    setQuizAnswers(updated);
    if (quizStep < QUIZ_QUESTIONS.length - 1) {
      setQuizStep((prev) => prev + 1);
    } else {
      setQuizCompleted(true);
    }
  };

  const handleResetQuiz = () => {
    setQuizAnswers({ travelStyle: '', mobilityNeed: '', colorMood: '' });
    setQuizStep(0);
    setQuizCompleted(false);
  };

  const recommendedVariant = quizRecommendation
    ? quizRecommendation.series.variants.find(
        (v) => v.id === quizRecommendation.recommendedColorId
      ) ?? quizRecommendation.series.variants[0]
    : null;

  // Rider figure pixel scaling inside SVG (155cm -> 185cm)
  const riderScaleRatio = (fitMetrics.riderHeightCm - 155) / 30;
  const riderHeadY = 48 - riderScaleRatio * 24;

  return (
    <section
      id="simulasi"
      className="border-b border-[#E2E8F0]/10 bg-[#0A0A0C] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.24em] text-[#CBD5E1] uppercase">
            Simulasi Interaktif Coter Smart Luggage
          </p>
          <h2 className="font-display mt-3 text-3xl sm:text-4xl font-semibold text-[#F8FAFC]">
            Uji Teknologi, Proporsi Kabin &amp; Pilih Koper Ideal Anda
          </h2>
          <p className="mt-3 text-base text-slate-300 leading-relaxed">
            Eksplorasi cara kerja layar Maps 6 inci, cek kesesuaian dimensi kabin serta tinggi
            pengendara, lalu temukan seri COTER yang paling tepat melalui kuis 3 langkah.
          </p>
        </div>

        {/* Interactive Feature 1 & 2 Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* FEATURE 1: Interactive 6" Smart Display Simulator */}
          <div className="flex flex-col rounded-xl border border-[#E2E8F0]/15 bg-[#141418] p-5 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium tracking-[0.18em] text-slate-400 uppercase">
                  Simulasi 01 · Interactive Smart Display
                </p>
                <h3 className="font-display mt-1.5 text-xl sm:text-2xl font-semibold text-[#F8FAFC]">
                  Simulasi Layar Maps 6&quot; Interaktif
                </h3>
              </div>
              <span className="font-mono-tabular text-xs text-[#CBD5E1] whitespace-nowrap">
                14 × 8 cm
              </span>
            </div>

            {/* Mode Buttons */}
            <div
              className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2"
              role="tablist"
              aria-label="Mode Simulasi Layar Maps 6 Inci"
            >
              {(
                [
                  { id: 'navigation', label: 'Mode Navigasi Bandara', icon: Compass },
                  { id: 'gps', label: 'Mode Pelacakan GPS', icon: MapPin },
                  { id: 'battery', label: 'Cek Baterai & Kunci', icon: BatteryCharging },
                ] as const
              ).map(({ id, label, icon: Icon }) => {
                const active = displayMode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setDisplayMode(id)}
                    className={`inline-flex items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                      active
                        ? 'border-[#E2E8F0] bg-[#E2E8F0] text-[#0A0A0C] font-semibold'
                        : 'border-[#E2E8F0]/15 bg-[#0A0A0C] text-slate-300 hover:border-[#E2E8F0]/40 hover:text-white'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span className="truncate">{label}</span>
                  </button>
                );
              })}
            </div>

            {/* 6-inch Physical Hardware Display Frame */}
            <div className="mt-5 rounded-xl border-2 border-[#E2E8F0]/25 bg-[#09090B] p-4 shadow-inner">
              <div className="flex items-center justify-between border-b border-[#E2E8F0]/10 pb-2.5 text-xs">
                <span className="font-mono-tabular font-medium text-[#F8FAFC]">
                  {displayData.badgeText}
                </span>
                <span className="font-mono-tabular text-slate-400">10:30 WIB</span>
              </div>

              {/* Screen Dynamic Graphic */}
              <div className="mt-3 overflow-hidden rounded-lg border border-[#E2E8F0]/15 bg-[#0F172A]/60 p-4">
                {displayMode === 'navigation' && (
                  <div className="space-y-3">
                    <svg viewBox="0 0 320 96" className="w-full h-24 rounded bg-[#0A1120]">
                      <path
                        d="M16 24 H304 M16 48 H304 M16 72 H304 M80 8 V88 M160 8 V88 M240 8 V88"
                        stroke="#E2E8F0"
                        strokeOpacity="0.08"
                      />
                      <path
                        d="M36 72 L112 72 L112 36 L278 36"
                        fill="none"
                        stroke="#E2E8F0"
                        strokeWidth="3"
                        strokeDasharray="6 4"
                      />
                      <circle cx="36" cy="72" r="5" fill="#94A3B8" />
                      <circle cx="278" cy="36" r="7" fill="#F8FAFC" />
                      <text x="22" y="20" fill="#94A3B8" fontSize="9" fontFamily="monospace">
                        ISLAND D
                      </text>
                      <text x="235" y="20" fill="#F8FAFC" fontSize="9" fontFamily="monospace">
                        GATE G12
                      </text>
                    </svg>
                    <p className="text-xs font-medium text-[#F8FAFC]">
                      {displayData.routeTitle}
                    </p>
                  </div>
                )}

                {displayMode === 'gps' && (
                  <div className="space-y-3">
                    <svg viewBox="0 0 320 96" className="w-full h-24 rounded bg-[#0A1120]">
                      <circle cx="160" cy="48" r="38" fill="none" stroke="#E2E8F0" strokeOpacity="0.15" />
                      <circle cx="160" cy="48" r="22" fill="none" stroke="#E2E8F0" strokeOpacity="0.3" />
                      <circle cx="160" cy="48" r="7" fill="#F8FAFC" />
                      <line x1="160" y1="6" x2="160" y2="90" stroke="#E2E8F0" strokeOpacity="0.12" />
                      <line x1="80" y1="48" x2="240" y2="48" stroke="#E2E8F0" strokeOpacity="0.12" />
                      <text x="16" y="20" fill="#94A3B8" fontSize="9" fontFamily="monospace">
                        SAT-LOCK: 14 SATELLITES
                      </text>
                      <text x="218" y="84" fill="#E2E8F0" fontSize="9" fontFamily="monospace">
                        DISTANCE: 1.8M
                      </text>
                    </svg>
                    <p className="text-xs font-medium text-[#F8FAFC]">
                      {displayData.routeTitle}
                    </p>
                  </div>
                )}

                {displayMode === 'battery' && (
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded border border-[#E2E8F0]/15 bg-[#0A0A0C] p-3">
                        <span className="text-[11px] text-slate-400">Kapasitas Modul</span>
                        <p className="font-mono-tabular mt-1 text-lg font-semibold text-[#F8FAFC]">
                          92.4 Wh
                        </p>
                        <div className="mt-2 h-2 w-full rounded bg-slate-800 overflow-hidden">
                          <div className="h-full w-[96%] bg-[#E2E8F0]" />
                        </div>
                      </div>
                      <div className="rounded border border-[#E2E8F0]/15 bg-[#0A0A0C] p-3">
                        <span className="text-[11px] text-slate-400">Status Penguncian</span>
                        <div className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-[#F8FAFC]">
                          <Lock className="h-4 w-4 text-[#CBD5E1]" aria-hidden="true" />
                          <span>Biometrik Aktif</span>
                        </div>
                        <p className="mt-2 text-[11px] text-slate-400">
                          Quick-Release Siap Kabin
                        </p>
                      </div>
                    </div>
                    <p className="text-xs font-medium text-[#F8FAFC]">
                      {displayData.routeTitle}
                    </p>
                  </div>
                )}
              </div>

              {/* Screen Telemetry Footer */}
              <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-lg bg-[#141418] px-3 py-2">
                  <span className="text-slate-400">{displayData.primaryMetricLabel}</span>
                  <p className="font-mono-tabular mt-0.5 font-semibold text-[#F8FAFC]">
                    {displayData.primaryMetricValue}
                  </p>
                </div>
                <div className="rounded-lg bg-[#141418] px-3 py-2">
                  <span className="text-slate-400">{displayData.secondaryMetricLabel}</span>
                  <p className="font-mono-tabular mt-0.5 font-semibold text-[#F8FAFC]">
                    {displayData.secondaryMetricValue}
                  </p>
                </div>
              </div>

              <p className="mt-3 text-xs text-slate-400">
                {displayData.statusLine} · {displayData.routeEta}
              </p>

              {/* Tactile Physical Bezel Control Strip */}
              <div className="mt-4 flex items-center justify-between border-t border-[#E2E8F0]/10 pt-3">
                <span className="text-[11px] text-slate-400">
                  Tombol Cepat Bodi:
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setDisplayMode('battery')}
                    className="rounded border border-[#E2E8F0]/15 bg-[#141418] px-2.5 py-1 text-[11px] text-slate-300 hover:border-[#E2E8F0]/40 hover:text-white"
                  >
                    Power
                  </button>
                  <button
                    type="button"
                    onClick={() => setDisplayMode('navigation')}
                    className="rounded border border-[#E2E8F0]/15 bg-[#141418] px-2.5 py-1 text-[11px] text-slate-300 hover:border-[#E2E8F0]/40 hover:text-white"
                  >
                    Home
                  </button>
                  <button
                    type="button"
                    onClick={() => setDisplayMode('gps')}
                    className="rounded border border-[#E2E8F0]/15 bg-[#141418] px-2.5 py-1 text-[11px] text-slate-300 hover:border-[#E2E8F0]/40 hover:text-white"
                  >
                    Maps
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* FEATURE 2: Smart Fit Visualizer */}
          <div className="flex flex-col rounded-xl border border-[#E2E8F0]/15 bg-[#141418] p-5 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium tracking-[0.18em] text-slate-400 uppercase">
                  Simulasi 02 · Smart Fit Visualizer
                </p>
                <h3 className="font-display mt-1.5 text-xl sm:text-2xl font-semibold text-[#F8FAFC]">
                  Simulasi Proporsi Kabin &amp; Tinggi Pengguna
                </h3>
              </div>
              <span className="font-mono-tabular text-xs text-[#CBD5E1] whitespace-nowrap">
                IATA 56×36×25
              </span>
            </div>

            {/* Scenario Switcher */}
            <div
              className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2"
              role="tablist"
              aria-label="Pilih Skenario Visualisasi Dimensi"
            >
              <button
                type="button"
                role="tab"
                aria-selected={fitScenario === 'cabin'}
                onClick={() => setFitScenario('cabin')}
                className={`inline-flex items-center justify-center gap-2 rounded-lg border px-3.5 py-2.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                  fitScenario === 'cabin'
                    ? 'border-[#E2E8F0] bg-[#E2E8F0] text-[#0A0A0C] font-semibold'
                    : 'border-[#E2E8F0]/15 bg-[#0A0A0C] text-slate-300 hover:border-[#E2E8F0]/40 hover:text-white'
                }`}
              >
                <Plane className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Masuk Kompartemen Kabin Pesawat</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={fitScenario === 'rider'}
                onClick={() => setFitScenario('rider')}
                className={`inline-flex items-center justify-center gap-2 rounded-lg border px-3.5 py-2.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                  fitScenario === 'rider'
                    ? 'border-[#E2E8F0] bg-[#E2E8F0] text-[#0A0A0C] font-semibold'
                    : 'border-[#E2E8F0]/15 bg-[#0A0A0C] text-slate-300 hover:border-[#E2E8F0]/40 hover:text-white'
                }`}
              >
                <Ruler className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Perbandingan Tinggi Pengendara 155–185cm</span>
              </button>
            </div>

            {/* Visualizer Canvas */}
            <div className="mt-5 flex-1 rounded-xl border border-[#E2E8F0]/15 bg-[#0A0A0C] p-4 flex flex-col justify-between">
              {fitScenario === 'cabin' ? (
                <div>
                  <svg
                    viewBox="0 0 360 175"
                    className="w-full h-44 rounded-lg bg-[#0E0E12] border border-[#E2E8F0]/10"
                    role="img"
                    aria-label="Diagram skala kompartemen kabin pesawat IATA terhadap COTER Premium dan COTER Exclusive"
                  >
                    {/* Overhead Bin Limit Box */}
                    <rect
                      x="22"
                      y="24"
                      width="316"
                      height="118"
                      rx="10"
                      fill="none"
                      stroke="#E2E8F0"
                      strokeDasharray="6 4"
                      strokeOpacity="0.4"
                    />
                    <text x="32" y="42" fill="#94A3B8" fontSize="9.5" fontFamily="monospace">
                      BATAS KOMPARTEMEN KABIN IATA (56 × 36 × 25 CM)
                    </text>

                    {/* COTER Premium Scale */}
                    <rect
                      x="44"
                      y="58"
                      width="108"
                      height="70"
                      rx="6"
                      fill="#18181B"
                      stroke="#E2E8F0"
                      strokeOpacity="0.7"
                    />
                    <text x="54" y="84" fill="#F8FAFC" fontSize="10" fontWeight="600">
                      COTER Premium
                    </text>
                    <text x="54" y="100" fill="#CBD5E1" fontSize="9" fontFamily="monospace">
                      55 × 36 × 24 cm
                    </text>
                    <text x="54" y="114" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">
                      Kabin 38L · 4.1 kg
                    </text>

                    {/* COTER Exclusive Scale */}
                    <rect
                      x="186"
                      y="56"
                      width="132"
                      height="72"
                      rx="6"
                      fill="#2A1621"
                      stroke="#E2E8F0"
                      strokeOpacity="0.7"
                    />
                    <text x="196" y="84" fill="#F8FAFC" fontSize="10" fontWeight="600">
                      COTER Exclusive
                    </text>
                    <text x="196" y="100" fill="#CBD5E1" fontSize="9" fontFamily="monospace">
                      55 × 36 × 25 cm
                    </text>
                    <text x="196" y="114" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">
                      Setang Lipat · ≤100Wh
                    </text>
                  </svg>

                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="rounded-lg border border-[#E2E8F0]/10 bg-[#141418] p-3">
                      <p className="font-semibold text-[#F8FAFC]">COTER Premium Series</p>
                      <p className="mt-1 text-slate-300">{fitMetrics.premiumClearanceStatus}</p>
                    </div>
                    <div className="rounded-lg border border-[#E2E8F0]/10 bg-[#141418] p-3">
                      <p className="font-semibold text-[#F8FAFC]">COTER Exclusive Series</p>
                      <p className="mt-1 text-slate-300">{fitMetrics.exclusiveClearanceStatus}</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="mb-3 flex items-center justify-between gap-4">
                    <label
                      htmlFor="rider-height-range"
                      className="text-xs font-medium text-slate-300"
                    >
                      Tinggi Pengendara:
                    </label>
                    <span className="font-mono-tabular text-sm font-semibold text-[#F8FAFC]">
                      {fitMetrics.riderHeightCm} cm
                    </span>
                  </div>
                  <input
                    id="rider-height-range"
                    type="range"
                    min={155}
                    max={185}
                    step={1}
                    value={fitMetrics.riderHeightCm}
                    onChange={(e) => setRiderHeightCm(Number(e.target.value))}
                    className="w-full accent-[#E2E8F0] cursor-pointer"
                  />
                  <div className="flex justify-between font-mono-tabular text-[11px] text-slate-400 mt-1">
                    <span>155 cm</span>
                    <span>170 cm</span>
                    <span>185 cm</span>
                  </div>

                  <svg
                    viewBox="0 0 360 155"
                    className="mt-3 w-full h-36 rounded-lg bg-[#0E0E12] border border-[#E2E8F0]/10"
                    role="img"
                    aria-label={`Simulasi proporsi pengendara tinggi ${fitMetrics.riderHeightCm} cm mengendarai COTER Exclusive`}
                  >
                    {/* Floor */}
                    <line x1="20" y1="138" x2="340" y2="138" stroke="#E2E8F0" strokeOpacity="0.25" />

                    {/* Rider silhouette scaling cleanly with height */}
                    <circle cx="152" cy={riderHeadY} r="11" fill="#E2E8F0" fillOpacity="0.9" />
                    <path
                      d={`M152 ${riderHeadY + 13} L148 86 L186 84`}
                      fill="none"
                      stroke="#CBD5E1"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                    {/* Torso & legs seated */}
                    <path
                      d={`M152 ${riderHeadY + 14} L138 92 L168 118 L168 134`}
                      fill="none"
                      stroke="#E2E8F0"
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    {/* COTER Exclusive Scooter Luggage */}
                    <rect
                      x="126"
                      y="92"
                      width="68"
                      height="38"
                      rx="6"
                      fill="#581C38"
                      stroke="#E2E8F0"
                      strokeOpacity="0.7"
                    />
                    <line x1="184" y1="92" x2="190" y2="70" stroke="#E2E8F0" strokeWidth="4" />
                    <line x1="180" y1="70" x2="200" y2="70" stroke="#F8FAFC" strokeWidth="4" strokeLinecap="round" />
                    <circle cx="138" cy="133" r="6" fill="#0A0A0C" stroke="#E2E8F0" strokeWidth="2" />
                    <circle cx="182" cy="133" r="6" fill="#0A0A0C" stroke="#E2E8F0" strokeWidth="2" />

                    <text x="220" y="54" fill="#F8FAFC" fontSize="10" fontFamily="monospace">
                      TINGGI: {fitMetrics.riderHeightCm} CM
                    </text>
                    <text x="220" y="72" fill="#CBD5E1" fontSize="9" fontFamily="monospace">
                      REACH: {fitMetrics.seatToHandleDistanceCm} CM
                    </text>
                    <text x="220" y="90" fill="#94A3B8" fontSize="9" fontFamily="monospace">
                      MAKS BEBAN: 110 KG
                    </text>
                  </svg>

                  <div className="mt-3 rounded-lg border border-[#E2E8F0]/10 bg-[#141418] p-3 text-xs">
                    <p className="font-semibold text-[#F8FAFC]">{fitMetrics.riderPostureLabel}</p>
                    <p className="mt-1 text-slate-300">{fitMetrics.comfortScoreText}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* FEATURE 3: Smart Travel Quiz (3-Step Recommendation Engine) */}
        <div className="mt-8 rounded-xl border border-[#E2E8F0]/15 bg-[#141418] p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#E2E8F0]/10 pb-5">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] text-slate-400 uppercase">
                Simulasi 03 · Smart Travel Quiz
              </p>
              <h3 className="font-display mt-1.5 text-2xl font-semibold text-[#F8FAFC]">
                Temukan COTER Pilihanmu Dalam 3 Langkah
              </h3>
            </div>

            <div className="flex items-center gap-3">
              {!quizCompleted && (
                <span className="font-mono-tabular text-xs font-medium text-[#CBD5E1]">
                  Langkah {quizStep + 1} dari {QUIZ_QUESTIONS.length}
                </span>
              )}
              {(quizStep > 0 || quizCompleted) && (
                <button
                  type="button"
                  onClick={handleResetQuiz}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0]/20 bg-[#0A0A0C] px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ulangi Kuis</span>
                </button>
              )}
            </div>
          </div>

          {!quizCompleted && currentQuestion ? (
            <div className="mt-6">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#0A0A0C]">
                <div
                  className="h-full bg-[#E2E8F0] transition-all duration-200"
                  style={{
                    width: `${((quizStep + 1) / QUIZ_QUESTIONS.length) * 100}%`,
                  }}
                />
              </div>

              <h4 className="mt-5 text-lg font-semibold text-[#F8FAFC]">
                {currentQuestion.question}
              </h4>
              <p className="mt-1 text-sm text-slate-400">{currentQuestion.helper}</p>

              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                {currentQuestion.options.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => handleSelectQuizOption(currentQuestion.id, option.id)}
                    className="flex flex-col items-start rounded-xl border border-[#E2E8F0]/15 bg-[#0A0A0C] p-5 text-left transition-colors duration-150 hover:border-[#E2E8F0]/60 hover:bg-[#1B1B21] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span className="text-base font-semibold text-[#F8FAFC]">
                      {option.label}
                    </span>
                    <span className="mt-1.5 text-sm text-slate-300 leading-relaxed">
                      {option.detail}
                    </span>
                  </button>
                ))}
              </div>

              {quizStep > 0 && (
                <button
                  type="button"
                  onClick={() => setQuizStep((prev) => Math.max(0, prev - 1))}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Kembali ke langkah sebelumnya</span>
                </button>
              )}
            </div>
          ) : quizRecommendation && recommendedVariant ? (
            <div
              data-testid="quiz-result-card"
              className="mt-6 grid grid-cols-1 items-center gap-6 rounded-xl border border-[#E2E8F0]/20 bg-[#0A0A0C] p-5 sm:p-6 lg:grid-cols-12"
            >
              <figure className="lg:col-span-4">
                <div className="overflow-hidden rounded-lg bg-[#F4F6F8] p-4">
                  <ResilientImage
                    src={recommendedVariant.image}
                    alt={recommendedVariant.alt}
                    fallbackTitle={recommendedVariant.figcaption}
                    className="mx-auto aspect-[4/3] w-full max-w-[260px]"
                    imgClassName="h-full w-full object-contain mix-blend-multiply"
                  />
                </div>
                <figcaption className="mt-2 text-center text-xs text-slate-400">
                  {recommendedVariant.figcaption}
                </figcaption>
              </figure>

              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 text-xs font-medium text-[#CBD5E1] uppercase tracking-[0.18em]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Rekomendasi Terbaik Untuk Anda</span>
                </div>
                <h4 className="font-display mt-2 text-2xl sm:text-3xl font-semibold text-[#F8FAFC]">
                  {quizRecommendation.series.name} — {quizRecommendation.recommendedColorName}
                </h4>
                <p className="mt-2 font-mono-tabular text-base font-semibold text-[#E2E8F0]">
                  {quizRecommendation.series.priceDisplay}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {quizRecommendation.reason}
                </p>

                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <a
                    href={quizRecommendation.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="quiz-whatsapp-cta"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#F8FAFC] via-[#E2E8F0] to-[#CBD5E1] px-6 py-3 text-sm font-semibold text-[#0A0A0C] transition-transform duration-150 hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Pesan Rekomendasi Ini via WhatsApp</span>
                  </a>
                  <a
                    href="#koleksi"
                    className="inline-flex items-center justify-center rounded-lg border border-[#E2E8F0]/20 bg-[#141418] px-5 py-3 text-sm font-medium text-[#E2E8F0] hover:border-[#E2E8F0]/45 hover:text-white"
                  >
                    Lihat Semua Warna ({PRODUCTS.find((p) => p.id === quizRecommendation.series.id)?.variants.length})
                  </a>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

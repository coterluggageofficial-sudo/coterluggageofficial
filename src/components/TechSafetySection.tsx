import { TECH_FEATURES, type TechFeatureItem } from '../data/coterData';

function FeatureSchematicGraphic({ iconKey, alt }: { iconKey: TechFeatureItem['iconKey']; alt: string }) {
  if (iconKey === 'maps') {
    return (
      <svg
        viewBox="0 0 360 180"
        className="h-full w-full"
        role="img"
        aria-label={alt}
      >
        <rect x="0" y="0" width="360" height="180" fill="#0E0E12" />
        <rect x="28" y="22" width="304" height="136" rx="12" fill="#14141A" stroke="#E2E8F0" strokeOpacity="0.3" strokeWidth="1.5" />
        <rect x="42" y="34" width="276" height="94" rx="6" fill="#0B1320" stroke="#94A3B8" strokeOpacity="0.25" />
        {/* Terminal map grid */}
        <path d="M42 66 H318 M42 98 H318 M120 34 V128 M230 34 V128" stroke="#E2E8F0" strokeOpacity="0.08" />
        {/* Route path */}
        <path d="M72 110 L132 110 L132 66 L264 66" fill="none" stroke="#E2E8F0" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="72" cy="110" r="5" fill="#94A3B8" />
        <circle cx="264" cy="66" r="7" fill="#F8FAFC" />
        <circle cx="264" cy="66" r="13" fill="none" stroke="#E2E8F0" strokeOpacity="0.35" />
        <text x="54" y="52" fill="#E2E8F0" fontSize="10" fontFamily="monospace">GATE G12 · 230M</text>
        <text x="54" y="146" fill="#94A3B8" fontSize="10" fontFamily="monospace">LAYAR 6.0&quot; (14 × 8 CM)</text>
        <text x="242" y="146" fill="#E2E8F0" fontSize="10" fontFamily="monospace">GPS ACTIVE</text>
      </svg>
    );
  }

  if (iconKey === 'handlebar') {
    return (
      <svg
        viewBox="0 0 360 180"
        className="h-full w-full"
        role="img"
        aria-label={alt}
      >
        <rect x="0" y="0" width="360" height="180" fill="#0E0E12" />
        {/* Handlebar silhouette */}
        <line x1="70" y1="54" x2="290" y2="54" stroke="#E2E8F0" strokeWidth="6" strokeLinecap="round" strokeOpacity="0.85" />
        <rect x="148" y="38" width="64" height="32" rx="6" fill="#1B1B22" stroke="#E2E8F0" strokeOpacity="0.45" />
        <line x1="180" y1="70" x2="180" y2="112" stroke="#94A3B8" strokeWidth="5" />
        {/* Ergonomic seat */}
        <path d="M110 120 Q180 108 258 122 L250 144 L118 144 Z" fill="#1F222A" stroke="#E2E8F0" strokeOpacity="0.4" strokeWidth="1.5" />
        <text x="54" y="34" fill="#94A3B8" fontSize="10" fontFamily="monospace">REM PRESISI</text>
        <text x="236" y="34" fill="#E2E8F0" fontSize="10" fontFamily="monospace">AKSELERASI</text>
        <text x="128" y="164" fill="#94A3B8" fontSize="10" fontFamily="monospace">KURSI ERGONOMIS · 110 KG</text>
      </svg>
    );
  }

  if (iconKey === 'usbc') {
    return (
      <svg
        viewBox="0 0 360 180"
        className="h-full w-full"
        role="img"
        aria-label={alt}
      >
        <rect x="0" y="0" width="360" height="180" fill="#0E0E12" />
        {/* Tactile button strip */}
        <rect x="44" y="32" width="272" height="44" rx="8" fill="#16161C" stroke="#E2E8F0" strokeOpacity="0.25" />
        <circle cx="88" cy="54" r="11" fill="#0A0A0C" stroke="#E2E8F0" strokeOpacity="0.5" />
        <circle cx="148" cy="54" r="11" fill="#0A0A0C" stroke="#E2E8F0" strokeOpacity="0.5" />
        <circle cx="208" cy="54" r="11" fill="#0A0A0C" stroke="#E2E8F0" strokeOpacity="0.5" />
        <circle cx="268" cy="54" r="11" fill="#E2E8F0" fillOpacity="0.15" stroke="#F8FAFC" />
        <text x="72" y="92" fill="#94A3B8" fontSize="9" fontFamily="monospace">PWR</text>
        <text x="133" y="92" fill="#94A3B8" fontSize="9" fontFamily="monospace">HOME</text>
        <text x="193" y="92" fill="#94A3B8" fontSize="9" fontFamily="monospace">BACK</text>
        <text x="253" y="92" fill="#E2E8F0" fontSize="9" fontFamily="monospace">MAPS</text>
        {/* USB-C port & LED bar */}
        <rect x="86" y="110" width="52" height="22" rx="11" fill="#0A0A0C" stroke="#E2E8F0" strokeOpacity="0.55" strokeWidth="1.5" />
        <rect x="96" y="118" width="32" height="6" rx="3" fill="#94A3B8" />
        <rect x="168" y="115" width="110" height="12" rx="4" fill="#0A0A0C" stroke="#E2E8F0" strokeOpacity="0.2" />
        <rect x="172" y="118" width="84" height="6" rx="2" fill="#E2E8F0" />
        <text x="84" y="152" fill="#94A3B8" fontSize="10" fontFamily="monospace">USB-C FAST OUT</text>
        <text x="200" y="152" fill="#E2E8F0" fontSize="10" fontFamily="monospace">LED 92%</text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 360 180"
      className="h-full w-full"
      role="img"
      aria-label={alt}
    >
      <rect x="0" y="0" width="360" height="180" fill="#0E0E12" />
      {/* Modular battery pack */}
      <rect x="76" y="42" width="176" height="92" rx="10" fill="#16161C" stroke="#E2E8F0" strokeOpacity="0.4" strokeWidth="1.5" />
      <rect x="252" y="66" width="18" height="44" rx="4" fill="#E2E8F0" fillOpacity="0.25" stroke="#E2E8F0" strokeOpacity="0.45" />
      <rect x="94" y="60" width="32" height="56" rx="4" fill="#E2E8F0" fillOpacity="0.85" />
      <rect x="134" y="60" width="32" height="56" rx="4" fill="#E2E8F0" fillOpacity="0.6" />
      <rect x="174" y="60" width="32" height="56" rx="4" fill="#E2E8F0" fillOpacity="0.35" />
      <text x="94" y="156" fill="#E2E8F0" fontSize="10" fontFamily="monospace">REMOVABLE ≤ 100 WH · IATA CABIN SAFE</text>
    </svg>
  );
}

export function TechSafetySection() {
  return (
    <section
      id="teknologi"
      className="border-b border-[#E2E8F0]/10 bg-[#141418] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.24em] text-[#CBD5E1] uppercase">
              Rekayasa &amp; Keselamatan Penerbangan
            </p>
            <h2 className="font-display mt-3 text-3xl sm:text-4xl font-semibold text-[#F8FAFC]">
              Teknologi Pintar yang Dirancang Untuk Regulasi Kabin Dunia
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-300">
            Setiap detail komponen Coter Smart Luggage dikembangkan untuk keandalan mobilitas di
            terminal bandara sekaligus mematuhi standar keamanan kabin IATA.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {TECH_FEATURES.map((feature) => (
            <article
              key={feature.id}
              className="flex flex-col rounded-xl border border-[#E2E8F0]/15 bg-[#0A0A0C] p-5 sm:p-6"
            >
              <div className="flex items-center justify-between gap-4 text-xs">
                <span className="font-mono-tabular font-medium text-[#CBD5E1]">
                  {feature.index}. Fitur Inti
                </span>
                <span className="text-slate-400">{feature.seriesApplicability}</span>
              </div>

              <h3 className="font-display mt-3 text-xl font-semibold text-[#F8FAFC]">
                {feature.title}
              </h3>

              <figure className="mt-4">
                <div className="overflow-hidden rounded-lg border border-[#E2E8F0]/15 bg-[#0E0E12] aspect-[2/1]">
                  <FeatureSchematicGraphic iconKey={feature.iconKey} alt={feature.imageAlt} />
                </div>
                <figcaption className="mt-2.5 text-xs font-medium text-[#E2E8F0]">
                  {feature.captionTitle}
                </figcaption>
              </figure>

              <p className="mt-3 text-sm leading-relaxed text-slate-300 flex-1">
                {feature.description}
              </p>

              <p className="mt-4 border-t border-[#E2E8F0]/10 pt-3 font-mono-tabular text-xs text-slate-400">
                {feature.technicalNote}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

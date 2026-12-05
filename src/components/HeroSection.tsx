import { ArrowDownRight, MessageCircle } from 'lucide-react';
import { HERO_DATA } from '../data/coterData';
import { buildWhatsAppUrl } from '../utils/coterLogic';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  return (
    <section
      id="beranda"
      className="relative overflow-hidden border-b border-[#E2E8F0]/10 bg-[#0A0A0C]"
    >
      {/* Subtle radial platinum atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-[#E2E8F0]/[0.04] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-10 pb-12 sm:px-6 lg:px-8 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="text-xs font-medium tracking-[0.24em] text-[#CBD5E1] uppercase">
              COTER LUGGAGE OFFICIAL INDONESIA
            </p>

            <h1 className="font-display mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] xl:text-5xl font-semibold leading-[1.15] tracking-wide text-chrome-gradient">
              {HERO_DATA.headline}
            </h1>

            <p className="mt-5 text-base leading-relaxed text-slate-300 max-w-xl">
              {HERO_DATA.subheadline}
            </p>

            <p className="mt-3 text-sm leading-relaxed text-slate-400 max-w-xl">
              Coter Luggage Official menghadirkan pilihan koper pintar berteknologi tinggi: mulai
              dari koper pelacak GPS Maps hingga koper elektrik motor mini yang aman untuk kabin
              pesawat sesuai regulasi IATA.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-lg bg-gradient-to-r from-[#F8FAFC] via-[#E2E8F0] to-[#CBD5E1] px-6 py-3.5 text-sm font-semibold text-[#0A0A0C] transition-transform duration-150 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{HERO_DATA.primaryCtaLabel}</span>
              </a>

              <a
                href="#koleksi"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#E2E8F0]/25 bg-[#141418] px-5 py-3.5 text-sm font-medium text-[#E2E8F0] transition-colors duration-150 hover:border-[#E2E8F0]/50 hover:bg-[#1B1B21] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2E8F0] whitespace-nowrap shrink-0"
              >
                <span>{HERO_DATA.secondaryCtaLabel}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Comparison Visual Focal Anchor */}
          <div className="lg:col-span-7">
            <figure className="overflow-hidden rounded-xl border border-[#E2E8F0]/15 bg-[#141418] p-2 sm:p-3">
              <div className="overflow-hidden rounded-lg bg-[#1B1B21]">
                <ResilientImage
                  src={HERO_DATA.comparisonImage}
                  alt={HERO_DATA.comparisonAlt}
                  fallbackTitle={HERO_DATA.comparisonFigcaption}
                  className="aspect-[16/10] w-full"
                  imgClassName="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 px-1 text-xs text-slate-300">
                <span className="font-medium text-[#E2E8F0]">
                  {HERO_DATA.comparisonFigcaption}
                </span>
                <span className="text-slate-400">
                  Layar Maps 6&quot; · Baterai Kabin ≤ 100 Wh
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-Width 4-Column Key Specification Strip */}
        <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-[#E2E8F0]/10 bg-[#E2E8F0]/10 lg:grid-cols-4">
          {HERO_DATA.keyMetrics.map((metric) => (
            <div
              key={metric.label}
              className="bg-[#141418] px-5 py-4 sm:px-6 sm:py-5"
            >
              <p className="text-xs font-medium tracking-wider text-slate-400 uppercase">
                {metric.label}
              </p>
              <p className="font-mono-tabular mt-1.5 text-xl sm:text-2xl font-semibold text-[#F8FAFC]">
                {metric.value}
              </p>
              <p className="mt-1 text-xs text-slate-400">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

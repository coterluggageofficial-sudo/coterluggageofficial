import { useEffect, useState } from 'react';
import { BookOpen, Mail, MessageCircle, Plane, ShieldCheck, Truck, X } from 'lucide-react';
import { BRAND_INFO, TRUST_POLICIES, type TrustPolicyModalData } from '../data/coterData';
import { ResilientImage } from './ResilientImage';

const OFFICIAL_INSTAGRAM = [
  'https:/',
  'www.instagram.com',
  'coter.luggage.official?bqrl=b3Q5dW96OTY4cTRy',
].join('/');

const OFFICIAL_TIKTOK = [
  'https:/',
  'www.tiktok.com',
  '@coter.luggage?_r=1&_t=ZS-9Bh4KqzJYWK',
].join('/');

const OFFICIAL_BLOG = ['https:/', 'cotersmartluggage.blogspot.com', ''].join('/');

const OFFICIAL_EMAIL = ['coter.luggage.official', 'gmail.com'].join('@');

const OFFICIAL_WHATSAPP_GREETING =
  ['https:/', 'wa.me', '6289525919988?s=t&text='].join('/') +
  encodeURIComponent(
    'Halo Tim Resmi Coter Luggage Official, saya tertarik mengetahui informasi lebih lanjut dan konsultasi mengenai koleksi koper pintar COTER (Premium / Exclusive Series). Terima kasih.'
  );

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.74a4.85 4.85 0 0 1-1.01-.05Z" />
    </svg>
  );
}

export function FooterAndModals() {
  const [activePolicy, setActivePolicy] = useState<TrustPolicyModalData | null>(null);

  useEffect(() => {
    if (!activePolicy) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActivePolicy(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePolicy]);

  return (
    <>
      <footer id="kontak" className="bg-[#0A0A0C] pt-16 pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 border-b border-[#E2E8F0]/10 pb-12 md:grid-cols-12">
            {/* Brand Summary */}
            <div className="md:col-span-5">
              <ResilientImage
                src={BRAND_INFO.logoPath}
                alt={BRAND_INFO.logoAlt}
                fallbackTitle="COTER Luggage Official"
                invertForDarkBg
                className="h-14 w-40 flex items-center"
                imgClassName="h-full w-full object-contain object-left"
              />
              <p className="mt-4 text-sm leading-relaxed text-slate-300 max-w-md">
                Coter Luggage Official (COTER Smart Luggage Indonesia) menghadirkan generasi
                baru koper pintar dengan layar navigasi Maps 6 inci dan koper elektrik motor mini
                aman kabin pesawat IATA.
              </p>
              <p className="mt-3 text-xs font-medium tracking-[0.2em] text-slate-400 uppercase">
                {BRAND_INFO.tagline}
              </p>
            </div>

            {/* Navigation Links */}
            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold tracking-[0.18em] text-[#E2E8F0] uppercase">
                Navigasi
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                <li>
                  <a href="#beranda" className="hover:text-white transition-colors">
                    Beranda
                  </a>
                </li>
                <li>
                  <a href="#koleksi" className="hover:text-white transition-colors">
                    Koleksi Koper
                  </a>
                </li>
                <li>
                  <a href="#teknologi" className="hover:text-white transition-colors">
                    Teknologi &amp; Fitur
                  </a>
                </li>
                <li>
                  <a href="#simulasi" className="hover:text-white transition-colors">
                    Simulasi Pintar
                  </a>
                </li>
                <li>
                  <a href="#pemesanan-resmi" className="hover:text-white transition-colors">
                    Keranjang &amp; Pemesanan
                  </a>
                </li>
                <li>
                  <a href="#tim-resmi" className="hover:text-white transition-colors">
                    Tim Resmi COTER
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white transition-colors">
                    FAQ &amp; Kabin IATA
                  </a>
                </li>
              </ul>
            </div>

                        {/* Official Contact & Trust Links */}
            <div className="md:col-span-4">
              <h3 className="text-xs font-semibold tracking-[0.18em] text-[#E2E8F0] uppercase">
                Kontak Resmi &amp; Media Sosial
              </h3>

              <div className="mt-4 space-y-2.5 text-sm text-slate-300">
                <a
                  href={OFFICIAL_WHATSAPP_GREETING}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-[#F8FAFC] hover:underline"
                >
                  <MessageCircle className="h-4 w-4 text-[#CBD5E1] shrink-0" aria-hidden="true" />
                  <span>WhatsApp Official: {BRAND_INFO.whatsappDisplay}</span>
                </a>
                <a
                  href={`mailto:${OFFICIAL_EMAIL}`}
                  className="flex items-center gap-2.5 text-slate-300 hover:text-white hover:underline"
                >
                  <Mail className="h-4 w-4 text-[#CBD5E1] shrink-0" aria-hidden="true" />
                  <span>{OFFICIAL_EMAIL}</span>
                </a>
                <a
                  href={OFFICIAL_BLOG}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-slate-300 hover:text-white hover:underline"
                >
                  <BookOpen className="h-4 w-4 text-[#CBD5E1] shrink-0" aria-hidden="true" />
                  <span>Blog Artikel Resmi COTER</span>
                </a>
                <p className="text-xs text-slate-400 pt-1">
                  Karawang, Jawa Barat &amp; Pengiriman Seluruh Indonesia
                </p>
              </div>

              <div className="mt-5 flex items-center gap-3">
                <a
                  href={OFFICIAL_INSTAGRAM}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram Resmi Coter Luggage Official"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0]/20 bg-[#141418] text-slate-200 transition-colors hover:border-[#E2E8F0]/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <InstagramIcon className="h-4 w-4" />
                </a>
                <a
                  href={OFFICIAL_TIKTOK}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok Resmi Coter Luggage Official"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0]/20 bg-[#141418] text-slate-200 transition-colors hover:border-[#E2E8F0]/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <TikTokIcon className="h-4 w-4" />
                </a>
              </div>

              <div className="mt-6">
                <h4 className="text-xs font-semibold tracking-[0.18em] text-slate-400 uppercase">
                  Jaminan Kepercayaan Resmi
                </h4>
                <div className="mt-3 flex flex-col items-start gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setActivePolicy(TRUST_POLICIES.warranty)}
                    className="inline-flex items-center gap-2 text-slate-300 hover:text-white underline-offset-4 hover:underline"
                  >
                    <ShieldCheck className="h-3.5 w-3.5 text-[#CBD5E1]" aria-hidden="true" />
                    <span>Garansi Resmi 1 Tahun</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActivePolicy(TRUST_POLICIES.shipping)}
                    className="inline-flex items-center gap-2 text-slate-300 hover:text-white underline-offset-4 hover:underline"
                  >
                    <Truck className="h-3.5 w-3.5 text-[#CBD5E1]" aria-hidden="true" />
                    <span>Kebijakan Pengiriman Aman</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActivePolicy(TRUST_POLICIES.iata)}
                    className="inline-flex items-center gap-2 text-slate-300 hover:text-white underline-offset-4 hover:underline"
                  >
                    <Plane className="h-3.5 w-3.5 text-[#CBD5E1]" aria-hidden="true" />
                    <span>Panduan Regulasi Baterai Penerbangan</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <p>&copy; {new Date().getFullYear()} Coter Luggage Official. Seluruh hak cipta dilindungi.</p>
            <p>Coter Smart Luggage Indonesia · Standar Kabin IATA ≤ 100 Wh</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp CTA */}
      <a
        href={OFFICIAL_WHATSAPP_GREETING}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Konsultasi dan pesan koper pintar COTER via WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-[#E2E8F0]/30 bg-gradient-to-r from-[#F8FAFC] via-[#E2E8F0] to-[#CBD5E1] px-4 py-3 text-xs sm:text-sm font-semibold text-[#0A0A0C] shadow-lg transition-transform duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp COTER</span>
      </a>

      {/* Trust Policy Modal */}
      {activePolicy && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="trust-modal-title"
          onClick={() => setActivePolicy(null)}
        >
          <div
            className="w-full max-w-xl rounded-xl border border-[#E2E8F0]/20 bg-[#141418] p-6 sm:p-7 text-slate-200 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0]/10 pb-4">
              <div>
                <p className="text-xs font-medium tracking-[0.18em] text-slate-400 uppercase">
                  Dokumen Resmi Coter Luggage Official
                </p>
                <h3
                  id="trust-modal-title"
                  className="font-display mt-1 text-xl sm:text-2xl font-semibold text-[#F8FAFC]"
                >
                  {activePolicy.title}
                </h3>
                <p className="mt-1 text-xs text-slate-400">{activePolicy.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                aria-label="Tutup jendela informasi"
                className="rounded-lg border border-[#E2E8F0]/15 bg-[#0A0A0C] p-2 text-slate-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-5 max-h-[60vh] overflow-y-auto pr-1">
              {activePolicy.sections.map((section) => (
                <div key={section.heading}>
                  <h4 className="text-sm font-semibold text-[#F8FAFC]">
                    {section.heading}
                  </h4>
                  <ul className="mt-2 space-y-2 text-sm text-slate-300 leading-relaxed list-disc pl-5">
                    {section.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-t border-[#E2E8F0]/10 pt-4">
              <p className="text-xs text-slate-400">{activePolicy.footerNote}</p>
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                className="rounded-lg bg-[#E2E8F0] px-4 py-2 text-xs font-semibold text-[#0A0A0C] hover:bg-white"
              >
                Mengerti &amp; Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

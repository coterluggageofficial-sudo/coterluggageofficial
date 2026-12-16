import { useState } from 'react';
import { Menu, User, X } from 'lucide-react';
import { BRAND_INFO } from '../data/coterData';
import { ResilientImage } from './ResilientImage';
import {
  getStoredActiveMember,
  MemberAuthModal,
  type MemberRecord,
} from './MemberAuthModal';

const NAV_LINKS = [
  { href: '#beranda', label: 'Beranda' },
  { href: '#koleksi', label: 'Koleksi Koper' },
  { href: '#teknologi', label: 'Teknologi & Fitur' },
  { href: '#simulasi', label: 'Simulasi Pintar' },
  { href: '#tim-resmi', label: 'Tim Resmi' },
  { href: '#faq', label: 'FAQ' },
  { href: '#kontak', label: 'Kontak' },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [memberModalOpen, setMemberModalOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<MemberRecord | null>(() =>
    getStoredActiveMember()
  );

  return (
    <>
      <header className="sticky top-0 z-40 w-full max-w-full overflow-x-hidden border-b border-[#E2E8F0]/10 bg-[#0A0A0C]/90 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-1.5 px-2.5 py-2.5 sm:gap-4 sm:px-6 sm:py-3 lg:gap-6 lg:px-8">
          {/* Zone 1: Brand Logo */}
          <a
            href="#beranda"
            className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2E8F0] rounded"
            aria-label="COTER Smart Luggage Beranda"
          >
            <ResilientImage
              src={BRAND_INFO.logoPath}
              alt={BRAND_INFO.logoAlt}
              fallbackTitle="COTER"
              invertForDarkBg
              className="h-8 w-[72px] sm:h-11 sm:w-28 md:w-32 flex items-center"
              imgClassName="h-full w-full object-contain object-left"
            />
          </a>

          {/* Zone 2: Desktop Navigation Links */}
          <nav
            aria-label="Navigasi Utama"
            className="hidden lg:flex items-center gap-5 xl:gap-6 text-sm font-medium text-slate-300"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white underline-offset-8 hover:underline decoration-[#E2E8F0]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2E8F0] rounded px-1 py-1"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Member Login + Primary Action + Mobile Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setMemberModalOpen(true)}
              aria-label={currentUser ? currentUser.name.split(' ')[0] : 'Member'}
              className="inline-flex min-h-[38px] sm:min-h-[40px] items-center gap-1 sm:gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-[#E2E8F0]/25 bg-[#141418] px-2 py-1.5 sm:px-3 sm:py-2 text-xs sm:text-sm font-medium text-[#E2E8F0] transition-colors hover:border-[#E2E8F0]/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2E8F0]"
            >
              <User className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#CBD5E1]" aria-hidden="true" />
              <span>{currentUser ? currentUser.name.split(' ')[0] : 'Member'}</span>
            </button>

            <a
              href="#pemesanan-resmi"
              className="inline-flex min-h-[38px] sm:min-h-[40px] items-center whitespace-nowrap shrink-0 rounded-lg bg-gradient-to-r from-[#F8FAFC] via-[#E2E8F0] to-[#CBD5E1] px-2.5 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold text-[#0A0A0C] transition-transform duration-150 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span className="sm:hidden">Pesan</span>
              <span className="hidden sm:inline">Pesan Sekarang</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              className="lg:hidden inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-[#E2E8F0]/15 bg-[#141418] text-slate-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2E8F0]"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Navigasi Seluler"
            className="lg:hidden border-t border-[#E2E8F0]/10 bg-[#0A0A0C] px-4 py-4 sm:px-6"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-[#141418] hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <MemberAuthModal
        isOpen={memberModalOpen}
        onClose={() => setMemberModalOpen(false)}
        currentUser={currentUser}
        onAuthSuccess={(member) => setCurrentUser(member)}
        onLogout={() => setCurrentUser(null)}
      />
    </>
  );
}

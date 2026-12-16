import { useState, useEffect } from 'react';
import { CheckCircle2, LogIn, LogOut, ShieldCheck, UserCheck, UserPlus, Users, X } from 'lucide-react';

export interface MemberRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  lastLogin: string;
}

interface MemberAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: MemberRecord | null;
  onAuthSuccess: (member: MemberRecord) => void;
  onLogout: () => void;
}

const STORAGE_MEMBERS_KEY = 'coter_registered_members_v1';
const STORAGE_CURRENT_KEY = 'coter_active_member_v1';

export function getStoredActiveMember(): MemberRecord | null {
  try {
    const raw = localStorage.getItem(STORAGE_CURRENT_KEY);
    return raw ? (JSON.parse(raw) as MemberRecord) : null;
  } catch {
    return null;
  }
}

export function MemberAuthModal({
  isOpen,
  onClose,
  currentUser,
  onAuthSuccess,
  onLogout,
}: MemberAuthModalProps) {
  const [mode, setMode] = useState<'login' | 'register' | 'log'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [memberList, setMemberList] = useState<MemberRecord[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_MEMBERS_KEY);
      if (raw) setMemberList(JSON.parse(raw) as MemberRecord[]);
    } catch {
      setMemberList([]);
    }
  }, [isOpen, currentUser]);

  if (!isOpen) return null;

  const formatNow = () =>
    new Date().toLocaleString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }) + ' WIB';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setErrorMsg('Masukkan alamat email yang valid.');
      return;
    }

    if (mode === 'register') {
      if (!name.trim()) {
        setErrorMsg('Nama lengkap wajib diisi untuk pendaftaran member.');
        return;
      }
      if (!phone.trim()) {
        setErrorMsg('Nomor WhatsApp wajib diisi.');
        return;
      }

      const newMember: MemberRecord = {
        id: 'MBR-' + Date.now().toString().slice(-5),
        name: name.trim(),
        email: cleanEmail,
        phone: phone.trim(),
        lastLogin: formatNow(),
      };

      const updated = [newMember, ...memberList.filter((m) => m.email !== cleanEmail)];
      localStorage.setItem(STORAGE_MEMBERS_KEY, JSON.stringify(updated));
      localStorage.setItem(STORAGE_CURRENT_KEY, JSON.stringify(newMember));
      setMemberList(updated);
      onAuthSuccess(newMember);
      setName('');
      setEmail('');
      setPhone('');
      return;
    }

    // Mode Login
    const existing = memberList.find((m) => m.email === cleanEmail);
    if (!existing) {
      setErrorMsg('Email belum terdaftar sebagai Member COTER. Silakan pilih tab "Daftar Member Baru".');
      return;
    }

    const loggedInMember: MemberRecord = {
      ...existing,
      lastLogin: formatNow(),
    };

    const updated = [loggedInMember, ...memberList.filter((m) => m.email !== cleanEmail)];
    localStorage.setItem(STORAGE_MEMBERS_KEY, JSON.stringify(updated));
    localStorage.setItem(STORAGE_CURRENT_KEY, JSON.stringify(loggedInMember));
    setMemberList(updated);
    onAuthSuccess(loggedInMember);
    setEmail('');
  };

  const handleSignOut = () => {
    localStorage.removeItem(STORAGE_CURRENT_KEY);
    onLogout();
  };

  const buildWhatsAppMemberReport = (member: MemberRecord) =>
    ['https', '://', 'wa.me/6289525919988?s=t&text='].join('') +
    encodeURIComponent(
      `Halo Admin Coter Luggage Official, saya telah login sebagai Member COTER:\n• ID Member: ${member.id}\n• Nama: ${member.name}\n• Email: ${member.email}\n• WhatsApp: ${member.phone}\n• Waktu Login: ${member.lastLogin}`
    );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="member-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-[#E2E8F0]/20 bg-[#141418] p-6 sm:p-7 text-slate-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0]/10 pb-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#94A3B8] uppercase">
              COTER LUGGAGE OFFICIAL PRIVILEGE
            </p>
            <h2
              id="member-modal-title"
              className="font-display mt-1 text-xl sm:text-2xl font-semibold text-[#F8FAFC]"
            >
              Portal Member Resmi COTER
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup portal member"
            className="rounded-lg border border-[#E2E8F0]/15 bg-[#0A0A0C] p-2 text-slate-300 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Active Logged-In Member View */}
        {currentUser ? (
          <div className="mt-5 space-y-5">
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-4">
              <div className="flex items-center gap-2.5 text-emerald-300 text-sm font-semibold">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                <span>Anda Sedang Login sebagai Member Resmi</span>
              </div>
              <div className="mt-3 space-y-1.5 text-xs sm:text-sm text-slate-200">
                <p>
                  <span className="text-slate-400">Nama:</span> <strong>{currentUser.name}</strong> ({currentUser.id})
                </p>
                <p>
                  <span className="text-slate-400">Email:</span> {currentUser.email}
                </p>
                <p>
                  <span className="text-slate-400">No. WhatsApp:</span> {currentUser.phone}
                </p>
                <p>
                  <span className="text-slate-400">Waktu Login Terakhir:</span> {currentUser.lastLogin}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={buildWhatsAppMemberReport(currentUser)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#F8FAFC] via-[#E2E8F0] to-[#CBD5E1] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#0A0A0C] hover:opacity-95"
              >
                <UserCheck className="h-4 w-4" />
                <span>Konfirmasi Kehadiran ke Admin WA</span>
              </a>
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-red-400/30 bg-red-950/30 px-4 py-2.5 text-xs sm:text-sm font-medium text-red-200 hover:bg-red-950/50"
              >
                <LogOut className="h-4 w-4" />
                <span>Keluar (Logout)</span>
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Navigation Tabs */}
            <div className="mt-4 grid grid-cols-3 gap-1.5 rounded-xl bg-[#0A0A0C] p-1 border border-[#E2E8F0]/10 text-xs font-medium">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setErrorMsg('');
                }}
                className={`rounded-lg py-2 px-2 transition ${
                  mode === 'login' ? 'bg-[#E2E8F0] text-[#0A0A0C] font-semibold' : 'text-slate-300 hover:text-white'
                }`}
              >
                Masuk (Login)
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('register');
                  setErrorMsg('');
                }}
                className={`rounded-lg py-2 px-2 transition ${
                  mode === 'register' ? 'bg-[#E2E8F0] text-[#0A0A0C] font-semibold' : 'text-slate-300 hover:text-white'
                }`}
              >
                Daftar Member
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('log');
                  setErrorMsg('');
                }}
                className={`rounded-lg py-2 px-2 transition ${
                  mode === 'log' ? 'bg-[#E2E8F0] text-[#0A0A0C] font-semibold' : 'text-slate-300 hover:text-white'
                }`}
              >
                Log Member ({memberList.length})
              </button>
            </div>

            {mode === 'log' ? (
              <div className="mt-4 space-y-3">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Users className="h-4 w-4 text-[#CBD5E1]" />
                  <span>Riwayat Member Terdaftar &amp; Aktivitas Login Perangkat Ini:</span>
                </div>
                {memberList.length === 0 ? (
                  <p className="rounded-xl border border-[#E2E8F0]/10 bg-[#0A0A0C] p-4 text-center text-xs text-slate-400">
                    Belum ada member yang login. Silakan daftar pada tab &quot;Daftar Member&quot;.
                  </p>
                ) : (
                  <div className="max-h-56 overflow-y-auto space-y-2 pr-1">
                    {memberList.map((m) => (
                      <div
                        key={m.id + m.lastLogin}
                        className="rounded-xl border border-[#E2E8F0]/10 bg-[#0A0A0C] p-3 text-xs flex items-center justify-between gap-2"
                      >
                        <div>
                          <p className="font-semibold text-white">
                            {m.name} <span className="text-slate-400 font-normal">({m.id})</span>
                          </p>
                          <p className="text-slate-400">{m.email} · {m.phone}</p>
                        </div>
                        <span className="text-[11px] text-emerald-300 whitespace-nowrap">
                          {m.lastLogin}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
                {mode === 'register' && (
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">
                      Nama Lengkap Member
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Contoh: Alya Sabita"
                      className="w-full rounded-lg border border-[#E2E8F0]/20 bg-[#0A0A0C] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#E2E8F0] focus:outline-none"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Alamat Email Member
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@email.com"
                    className="w-full rounded-lg border border-[#E2E8F0]/20 bg-[#0A0A0C] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#E2E8F0] focus:outline-none"
                  />
                </div>

                {mode === 'register' && (
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">
                      Nomor WhatsApp Aktif
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="08xxxxxxxxxx"
                      className="w-full rounded-lg border border-[#E2E8F0]/20 bg-[#0A0A0C] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#E2E8F0] focus:outline-none"
                    />
                  </div>
                )}

                {errorMsg && (
                  <p className="rounded-lg border border-red-400/30 bg-red-950/30 px-3 py-2 text-xs text-red-200">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#F8FAFC] via-[#E2E8F0] to-[#CBD5E1] px-4 py-2.5 text-sm font-semibold text-[#0A0A0C] hover:opacity-95 transition"
                >
                  {mode === 'login' ? (
                    <>
                      <LogIn className="h-4 w-4" />
                      <span>Masuk ke Akun Member</span>
                    </>
                  ) : (
                    <>
                      <UserPlus className="h-4 w-4" />
                      <span>Daftar &amp; Masuk Sekarang</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </>
        )}

              <div className="mt-5 flex items-center gap-2 border-t border-[#E2E8F0]/10 pt-3 text-[11px] text-slate-400">
          <ShieldCheck className="h-4 w-4 text-[#CBD5E1] shrink-0" />
          <span>Keanggotaan resmi Coter Luggage Official · Prioritas layanan garansi &amp; rilis edisi terbatas.</span>
        </div>
      </div>
    </div>
  );
}

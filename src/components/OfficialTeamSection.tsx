const teamMembers = [
  {
    name: 'Alya Sabita',
    role: 'CEO (Chief Executive Officer — Brand & Vision)',
    photo: '/tim 1.png',
    bio: 'Memimpin arah strategis Coter Luggage Official dan memastikan standar kualitas produk smart luggage di Indonesia.',
  },
  {
    name: 'Desni Anriyepna Butar Butar',
    role: 'CPO (Chief Product Officer — Quality & Innovation)',
    photo: '/tim 2.png',
    bio: 'Mengawasi inovasi layar navigasi Maps 6 inci, performa motor elektrik, serta sertifikasi baterai kabin ≤ 100 Wh.',
  },
  {
    name: 'Madinatul Musyarofah Al Ansyariah',
    role: 'COO (Chief Operating Officer — Customer & Logistics)',
    photo: '/tim 3.png',
    bio: 'Mengelola layanan pelanggan, kuota Limited Edition COTER Exclusive, dan pengiriman berasuransi dari Karawang.',
  },
  {
    name: 'Nabila Maulidia',
    role: 'CFO (Chief Financial Officer — Finance & Verification)',
    photo: '/tim 4.png',
    bio: 'Bertanggung jawab atas penerbitan invoice resmi, verifikasi pembayaran QRIS/DANA/Bank, serta administrasi garansi 1 tahun.',
  },
  {
    name: 'Sofi Nurazizah Yahya',
    role: 'CMO (Chief Marketing Officer — Digital & Partnership)',
    photo: '/tim 5.png',
    bio: 'Mengelola strategi pemasaran digital, kemitraan korporat (B2B), serta kanal resmi Instagram dan TikTok COTER.',
  },
];

export function OfficialTeamSection() {
  return (
    <section
      id="tim-resmi"
      aria-labelledby="heading-tim"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0A0A0C] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-block text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase text-[#94A3B8] mb-3">
            TIM RESMI DI BALIK COTER LUGGAGE OFFICIAL
          </span>
          <h2
            id="heading-tim"
            className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4"
          >
            Tim Coter Smart Luggage Indonesia
          </h2>
          <p className="text-[#CBD5E1] text-base sm:text-lg">
            Didukung oleh 5 jajaran manajemen berdedikasi di Karawang, Jawa Barat yang memastikan
            kualitas produk, transparansi pembayaran, dan layanan purna jual resmi.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {teamMembers.map((member) => (
            <div
              key={member.photo}
              className="rounded-2xl bg-[#141418] border border-white/10 p-5 text-center flex flex-col items-center hover:border-white/25 transition"
            >
              <img
                src={member.photo}
                alt={`${member.name} - ${member.role} Coter Luggage Official`}
                loading="lazy"
                width={112}
                height={112}
                className="w-28 h-28 rounded-full object-cover object-top border-2 border-white/25 mb-4 bg-white"
              />
              <h3 className="text-base font-bold text-white leading-snug">{member.name}</h3>
              <p className="text-xs font-semibold text-[#94A3B8] mt-1 mb-3 leading-snug">
                {member.role}
              </p>
              <p className="text-xs text-[#CBD5E1] leading-relaxed">{member.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

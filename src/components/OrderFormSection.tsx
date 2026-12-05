import { useState } from 'react';

const productOptions = [
  {
    id: 'premium',
    name: 'COTER Premium Series (Smart Luggage with Maps)',
    badge: 'READY STOCK • REGULER',
    colors: ['Hitam', 'Biru Navy', 'Abu Silver', 'Soft Pink', 'Soft Yellow'],
  },
  {
    id: 'exclusive',
    name: 'COTER Exclusive Series (Rideable Smart Luggage)',
    badge: 'LIMITED EDITION • MEMBER / BATCH DROP',
    colors: ['Deep Burgundy', 'Graphite Grey'],
  },
];

const exclusiveAccessOptions = [
  'Daftar Priority Member (Akses Awal Tanpa Antre)',
  'Pre-Order Batch Terbatas (Jadwal Rilis Terdekat)',
  'Undangan Khusus / Kode Member COTER',
];

const airlines = [
  { name: 'Garuda Indonesia', status: 'Lolos Kabin (Baterai ≤ 100 Wh wajib dilepas saat X-Ray)' },
  { name: 'Singapore Airlines', status: 'Lolos Kabin (Baterai removable disimpan di tas kabin)' },
  { name: 'AirAsia / Citilink / Lion Air', status: 'Lolos Kabin (Kapasitas ≤ 100 Wh memenuhi aturan IATA)' },
  { name: 'Saudia / Emirates / Qatar Airways (Umroh & Haji)', status: 'Lolos Kabin (Lepas baterai sebelum masuk kabin pesawat)' },
];

export function OrderFormSection() {
  const [selectedSeries, setSelectedSeries] = useState<'premium' | 'exclusive'>('exclusive');
  const [selectedColor, setSelectedColor] = useState<string>('Deep Burgundy');
  const [exclusiveAccess, setExclusiveAccess] = useState<string>(exclusiveAccessOptions[0]);
  const [quantity, setQuantity] = useState<number>(1);
  const [customerName, setCustomerName] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('');
  const [shippingAddress, setShippingAddress] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<string>('Transfer Bank (BCA / Mandiri / BRI)');
  const [selectedAirline, setSelectedAirline] = useState<number>(0);
  const [showPaymentGuide, setShowPaymentGuide] = useState<boolean>(false);

  const currentProduct =
    productOptions.find((item) => item.id === selectedSeries) || productOptions[0];

  const handleSeriesChange = (seriesId: 'premium' | 'exclusive') => {
    setSelectedSeries(seriesId);
    const found = productOptions.find((item) => item.id === seriesId);
    if (found) {
      setSelectedColor(found.colors[0]);
    }
  };

  const mapsSearchQuery = shippingAddress.trim()
    ? `https://google.com{encodeURIComponent(shippingAddress)}`
    : 'https://google.com';

  const buildOrderSummary = () => {
    return [
      'Halo Tim Resmi COTER Luggage Official,',
      selectedSeries === 'exclusive'
        ? 'Saya ingin mengamankan kuota LIMITED EDITION COTER Exclusive melalui website:'
        : 'Saya ingin melakukan pemesanan melalui website:',
      '',
      `• Produk: ${currentProduct.name}`,
      ...(selectedSeries === 'exclusive'
        ? [`• Jalur Akses Limited Edition: ${exclusiveAccess}`]
        : []),
      `• Pilihan Warna: ${selectedColor}`,
      `• Jumlah Unit: ${quantity} unit`,
      `• Metode Pembayaran: ${paymentMethod}`,
      `• Nama Pemesan: ${customerName || '(Belum diisi)'}`,
      `• No. HP / WA: ${customerPhone || '(Belum diisi)'}`,
      `• Alamat Lengkap Pengiriman: ${shippingAddress || '(Belum diisi)'}`,
      ...(shippingAddress.trim() ? [`• Titik Google Maps: ${mapsSearchQuery}`] : []),
      '',
      'Mohon informasi ketersediaan kuota, jadwal rilis/pengiriman, dan invoice resmi COTER. Terima kasih.',
    ].join('\n');
  };

  const whatsappUrl = `https://wa.me{encodeURIComponent(
    buildOrderSummary()
  )}`;

  const emailSubject = encodeURIComponent(
    `${selectedSeries === 'exclusive' ? '[LIMITED EDITION] ' : ''}Pemesanan ${currentProduct.name} - ${selectedColor} (${customerName || 'Pelanggan Web'})`
  );
  const emailBody = encodeURIComponent(buildOrderSummary());
  const mailtoUrl = `mailto:coter.luggage.official@https://gmail.com{emailSubject}&body=${emailBody}`;

  return (
    <section
      id="pemesanan-resmi"
      aria-labelledby="heading-pemesanan"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0A0A0C] border-t border-white/10"
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase text-[#94A3B8] mb-3">
            FORMULIR PEMESANAN &amp; RESERVASI RESMI COTER LUGGAGE OFFICIAL
          </span>
          <h2
            id="heading-pemesanan"
            className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4"
          >
            Pesan Langsung dari Website
          </h2>
          <p className="text-[#CBD5E1] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Pilih seri reguler atau amankan kuota terbatas <strong>COTER Exclusive Limited Edition</strong>,
            lalu selesaikan reservasi via WhatsApp atau Email resmi.
          </p>
        </div>

        <div className="mb-8 rounded-2xl bg-[#141418] border border-white/15 p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                CEK KELAYAKAN KABIN MASKAPAI (IATA ≤ 100 Wh)
              </span>
              <p className="text-sm text-white font-medium mt-1">
                {airlines[selectedAirline].status}
              </p>
            </div>
            <select
              aria-label="Pilih Maskapai Penerbangan"
              value={selectedAirline}
              onChange={(e) => setSelectedAirline(Number(e.target.value))}
              className="rounded-xl bg-[#0E0E12] border border-white/20 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-white shrink-0"
            >
              {airlines.map((airline, idx) => (
                <option key={airline.name} value={idx}>
                  {airline.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="rounded-2xl bg-[#141418] border border-white/15 p-6 sm:p-10 shadow-2xl space-y-6">
          <div>
            <label className="block text-sm font-semibold text-white mb-3">
              1. Pilih Seri Koper Pintar
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {productOptions.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => handleSeriesChange(option.id as 'premium' | 'exclusive')}
                  className={`p-4 rounded-xl border text-left transition cursor-pointer ${
                    selectedSeries === option.id
                      ? 'bg-white text-[#0A0A0C] border-white font-semibold'
                      : 'bg-[#0E0E12] text-[#E2E8F0] border-white/15 hover:border-white/40'
                  }`}
                >
                  <span
                    className={`inline-block text-[10px] font-bold tracking-wider px-2 py-0.5 rounded mb-2 ${
                      selectedSeries === option.id
                        ? 'bg-[#0A0A0C] text-white'
                        : 'bg-white/10 text-[#CBD5E1]'
                    }`}
                  >
                    {option.badge}
                  </span>
                  <div className="text-base font-bold">
                    {option.id === 'premium' ? 'COTER Premium Series' : 'COTER Exclusive Series'}
                  </div>
                  <div
                    className={`text-xs mt-1 ${
                      selectedSeries === option.id ? 'text-[#334155]' : 'text-[#94A3B8]'
                    }`}
                  >
                    {option.id === 'premium'
                      ? 'Smart Luggage dengan Layar Maps 6"'
                      : 'Edisi Terbatas • Koper Elektrik Motor Mini'}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {selectedSeries === 'exclusive' && (
            <div className="rounded-xl bg-[#0E0E12] border border-white/25 p-4 sm:p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-white">
                  ★ AKSES KHUSUS COTER EXCLUSIVE (LIMITED EDITION)
                </span>
                <span className="text-xs text-[#94A3B8]">Kuota Batch Terbatas</span>
              </div>
              <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                COTER Exclusive diproduksi secara terbatas dan dibuka pada jadwal rilis tertentu
                atau khusus bagi <strong>Priority Member COTER</strong>. Pilih jalur reservasi Anda:
              </p>
              <select
                aria-label="Pilih Jalur Akses Limited Edition"
                value={exclusiveAccess}
                onChange={(e) => setExclusiveAccess(e.target.value)}
                className="w-full rounded-xl bg-[#141418] border border-white/20 px-4 py-3 text-sm sm:text-base text-white focus:outline-none focus:border-white"
              >
                {exclusiveAccessOptions.map((access) => (
                  <option key={access} value={access}>
                    {access}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-white mb-2">
                2. Pilih Warna ({currentProduct.colors.length} Tersedia)
              </label>
              <select
                value={selectedColor}
                onChange={(e) => setSelectedColor(e.target.value)}
                className="w-full rounded-xl bg-[#0E0E12] border border-white/20 px-4 py-3.5 text-base text-white focus:outline-none focus:border-white"
              >
                {currentProduct.colors.map((color) => (
                  <option key={color} value={color}>
                    {color}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-white mb-2">
                3. Jumlah Unit
              </label>
              <div className="flex items-center rounded-xl bg-[#0E0E12] border border-white/20 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-5 py-3.5 text-lg font-bold text-white hover:bg-white/10 cursor-pointer"
                >
                  −
                </button>
                <span className="flex-1 text-center text-base font-semibold text-white">
                  {quantity} Unit
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-5 py-3.5 text-lg font-bold text-white hover:bg-white/10 cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-white mb-2">
                4. Nama Lengkap Pemesan
              </label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Contoh: Budi Santoso"
                className="w-full rounded-xl bg-[#0E0E12] border border-white/20 px-4 py-3.5 text-base text-white placeholder-[#64748B] focus:outline-none focus:border-white"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-white mb-2">
                5. Nomor WhatsApp / HP Aktif
              </label>
              <input
                type="tel"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="Contoh: 081234567890"
                className="w-full rounded-xl bg-[#0E0E12] border border-white/20 px-4 py-3.5 text-base text-white placeholder-[#64748B] focus:outline-none focus:border-white"
              />
            </div>
          </div>

          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <label className="block text-sm font-semibold text-white">
                6. Alamat Lengkap &amp; Spesifik Pengiriman (Jalan, No. Rumah, Kecamatan, Kota, Kode Pos)
              </label>
              <a
                href={mapsSearchQuery}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-white underline underline-offset-4 hover:text-[#CBD5E1]"
              >
                Cek &amp; Tandai Titik di Google Maps ↗
              </a>
            </div>
            <textarea
              rows={3}
              value={shippingAddress}
              onChange={(e) => setShippingAddress(e.target.value)}
              placeholder="Contoh: Jl. Tuparev No. 12, RT 02/RW 05, Kel. Nagasari, Kec. Karawang Barat, Kab. Karawang, Jawa Barat 41312"
              className="w-full rounded-xl bg-[#0E0E12] border border-white/20 px-4 py-3 text-base text-white placeholder-[#64748B] focus:outline-none focus:border-white"
            />
          </div>

                    <div>
            <label className="block text-sm font-semibold text-white mb-2">
              7. Pilihan Metode Pembayaran
            </label>
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="w-full rounded-xl bg-[#0E0E12] border border-white/20 px-4 py-3.5 text-base text-white focus:outline-none focus:border-white"
            >
              <option value="Transfer Bank (BCA / Mandiri / BRI)">
                Transfer Bank Resmi (BCA / Mandiri / BRI)
              </option>
              <option value="QRIS Official COTER">QRIS Official COTER</option>
              <option value="Invoice Perusahaan / B2B">Invoice Perusahaan / B2B</option>
            </select>
          </div>

          <div className="pt-4 border-t border-white/10 space-y-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-white text-[#0A0A0C] px-6 py-4 text-base font-bold hover:bg-[#E2E8F0] transition"
            >
              <span>
                {selectedSeries === 'exclusive'
                  ? 'Amankan Kuota Limited Edition via WhatsApp'
                  : 'Kirim Pesanan & Bayar via WhatsApp (089525919988)'}
              </span>
            </a>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={mailtoUrl}
                className="w-full flex items-center justify-center rounded-xl bg-[#1E1E24] border border-white/20 text-white px-5 py-3.5 text-sm sm:text-base font-semibold hover:bg-white/10 transition"
              >
                Kirim Pesanan via Email Resmi
              </a>

              <button
                type="button"
                onClick={() => setShowPaymentGuide((prev) => !prev)}
                className="w-full flex items-center justify-center rounded-xl bg-[#1E1E24] border border-white/20 text-white px-5 py-3.5 text-sm sm:text-base font-semibold hover:bg-white/10 transition cursor-pointer"
              >
                {showPaymentGuide
                  ? 'Tutup Panduan Pembayaran ▲'
                  : 'Lihat Alur Pembayaran Resmi ▼'}
              </button>
            </div>
          </div>

          {showPaymentGuide && (
            <div className="rounded-xl bg-[#0E0E12] border border-white/15 p-5 text-sm sm:text-base text-[#CBD5E1] space-y-2 leading-relaxed">
              <p className="font-semibold text-white">
                Alur Reservasi &amp; Pembayaran Aman Coter Luggage Official:
              </p>
              <p>
                1. Untuk <strong>COTER Exclusive (Limited Edition)</strong>, tim admin akan
                mengonfirmasi ketersediaan slot batch / status Priority Member Anda terlebih
                dahulu sebelum penerbitan tagihan.
              </p>
              <p>
                2. Admin resmi COTER (<code>089525919988</code> /{' '}
                <code>coter.luggage.official@gmail.com</code>) akan mengirimkan{' '}
                <strong>Invoice Resmi</strong> beserta total harga, ongkos kirim berasuransi
                sesuai titik Google Maps Anda, dan nomor rekening / kode QRIS resmi perusahaan.
              </p>
              <p>
                3. Setelah pembayaran terverifikasi, unit koper pintar dikirim dari Karawang
                dengan garansi resmi 1 tahun dan nomor resi pelacakan.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}


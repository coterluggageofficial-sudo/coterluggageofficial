import { useState } from 'react';

interface CartItem {
  id: string;
  series: 'premium' | 'exclusive';
  name: string;
  color: string;
  unitPrice: number;
  quantity: number;
  accessNote?: string;
}

const PREMIUM_PRICE = 4950000;
const EXCLUSIVE_PRICE = 8950000;

const premiumColors = ['Hitam', 'Biru Navy', 'Abu Silver', 'Soft Pink', 'Soft Yellow'];
const exclusiveColors = ['Deep Burgundy', 'Graphite Grey'];

const exclusiveAccessOptions = [
  'Daftar Priority Member (Akses Awal Tanpa Antre)',
  'Pre-Order Batch Terbatas (Jadwal Rilis Terdekat)',
  'Undangan Khusus / Kode Member COTER',
];

const paymentChannels = [
  {
    id: 'qris',
    label: 'QRIS Official COTER (Semua E-Wallet & M-Banking)',
    detail: 'Pindai kode QR resmi pada Invoice checkout di bawah ini.',
  },
  {
    id: 'dana',
    label: 'E-Wallet (DANA / GoPay / OVO / ShopeePay)',
    detail: 'Pembayaran instan via akun DANA resmi COTER Indonesia (089525919988).',
  },
  {
    id: 'bank',
    label: 'Transfer Bank Resmi (BCA / Mandiri / BRI)',
    detail: 'Transfer ke rekening resmi perusahaan sesuai nomor Invoice Anda.',
  },
];

const airlines = [
  { name: 'Garuda Indonesia', status: 'Lolos Kabin (Baterai ≤ 100 Wh wajib dilepas saat X-Ray)' },
  { name: 'Singapore Airlines', status: 'Lolos Kabin (Baterai removable disimpan di tas kabin)' },
  { name: 'AirAsia / Citilink / Lion Air', status: 'Lolos Kabin (Kapasitas ≤ 100 Wh memenuhi aturan IATA)' },
  { name: 'Saudia / Emirates / Qatar Airways (Umroh & Haji)', status: 'Lolos Kabin (Lepas baterai sebelum masuk kabin pesawat)' },
];

const formatRupiah = (amount: number) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);

export function OrderFormSection() {
  const [selectedSeries, setSelectedSeries] = useState<'premium' | 'exclusive'>('premium');
  const [selectedColor, setSelectedColor] = useState<string>('Hitam');
  const [exclusiveAccess, setExclusiveAccess] = useState<string>(exclusiveAccessOptions[0]);
  const [quantity, setQuantity] = useState<number>(1);
  const [cart, setCart] = useState<CartItem[]>([]);

  const [customerName, setCustomerName] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('');
  const [shippingAddress, setShippingAddress] = useState<string>('');
  const [selectedPayment, setSelectedPayment] = useState<string>('qris');
  const [selectedAirline, setSelectedAirline] = useState<number>(0);
  const [generatedInvoice, setGeneratedInvoice] = useState<string | null>(null);

  const handleSeriesChange = (seriesId: 'premium' | 'exclusive') => {
    setSelectedSeries(seriesId);
    setSelectedColor(seriesId === 'premium' ? premiumColors[0] : exclusiveColors[0]);
    setQuantity(1);
  };

  const handleAddToCart = () => {
    const itemKey = `${selectedSeries}-${selectedColor}-${
      selectedSeries === 'exclusive' ? exclusiveAccess : 'reguler'
    }`;
    const itemName =
      selectedSeries === 'premium'
        ? 'COTER Premium Series (Smart Luggage Maps 6")'
        : 'COTER Exclusive Series (Limited Edition Rideable)';
    const unitPrice = selectedSeries === 'premium' ? PREMIUM_PRICE : EXCLUSIVE_PRICE;

    setCart((prev) => {
      const existing = prev.find((item) => item.id === itemKey);
      if (existing) {
        return prev.map((item) =>
          item.id === itemKey ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...prev,
        {
          id: itemKey,
          series: selectedSeries,
          name: itemName,
          color: selectedColor,
          unitPrice,
          quantity,
          accessNote: selectedSeries === 'exclusive' ? exclusiveAccess : undefined,
        },
      ];
    });
    setGeneratedInvoice(null);
  };

  const handleRemoveCartItem = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
    setGeneratedInvoice(null);
  };

  const totalAmount = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const hasExclusiveItem = cart.some((item) => item.series === 'exclusive');

    const [liveCoords, setLiveCoords] = useState<string | null>(null);
  const [locatingGps, setLocatingGps] = useState<boolean>(false);

  const mapsBase = ['https', '://', 'https://google.com', '/maps'].join('');
  const mapsSearchQuery = liveCoords
    ? `${mapsBase}?q=${liveCoords}`
    : shippingAddress.trim()
    ? `${mapsBase}/search/?api=1&query=${encodeURIComponent(shippingAddress)}`
    : mapsBase;

  const handleDetectLiveLocation = () => {
    if (!navigator.geolocation) {
      window.open(mapsSearchQuery, '_blank', 'noopener,noreferrer');
      return;
    }
    setLocatingGps(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coords = `${position.coords.latitude.toFixed(6)},${position.coords.longitude.toFixed(6)}`;
        setLiveCoords(coords);
        setLocatingGps(false);
        if (!shippingAddress.trim()) {
          setShippingAddress(`Titik GPS Terdeteksi: ${coords} (Lengkapi patokan/no. rumah)`);
        }
        window.open(`${mapsBase}?q=${coords}`, '_blank', 'noopener,noreferrer');
      },
      () => {
        setLocatingGps(false);
        window.open(mapsSearchQuery, '_blank', 'noopener,noreferrer');
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const currentPaymentObj =
    paymentChannels.find((p) => p.id === selectedPayment) || paymentChannels[0];

  const handleCreateOrderInvoice = () => {
    const randomCode = `COTER-${new Date().getFullYear()}${String(
      Math.floor(1000 + Math.random() * 9000)
    )}`;
    setGeneratedInvoice(randomCode);
  };

  const buildOrderMessage = () => {
    const itemsList =
      cart.length > 0
        ? cart
            .map(
              (item, idx) =>
                `${idx + 1}. ${item.name} — Warna: ${item.color} (${item.quantity}x) = ${formatRupiah(
                  item.unitPrice * item.quantity
                )}${item.accessNote ? `\n   [Akses Limited Edition: ${item.accessNote}]` : ''}`
            )
            .join('\n')
        : `1. ${
            selectedSeries === 'premium' ? 'COTER Premium Series' : 'COTER Exclusive Series'
          } — Warna: ${selectedColor} (${quantity}x)`;

    return [
      'Halo Tim Resmi COTER Luggage Official,',
      generatedInvoice
        ? `Berikut pesanan Checkout Website saya (No. Referensi: ${generatedInvoice}):`
        : 'Saya ingin menyelesaikan pesanan dari website COTER:',
      '',
      itemsList,
      '',
      ...(cart.length > 0 ? [`• Estimasi Total Produk: ${formatRupiah(totalAmount)}`] : []),
      `• Metode Pembayaran Dipilih: ${currentPaymentObj.label}`,
      `• Nama Pemesan: ${customerName || '(Belum diisi)'}`,
      `• No. HP / WA: ${customerPhone || '(Belum diisi)'}`,
      `• Alamat Lengkap Pengiriman: ${shippingAddress || '(Belum diisi)'}`,
      ...(shippingAddress.trim() ? [`• Titik Google Maps: ${mapsSearchQuery}`] : []),
      '',
      'Mohon konfirmasi ongkos kirim berasuransi dari Karawang dan verifikasi pembayaran/kuota resminya. Terima kasih.',
    ].join('\n');
  };

  const waBase = 'https://' + 'wa.me/6289525919988?text=';
  const whatsappUrl = waBase + encodeURIComponent(buildOrderMessage());
  const emailAddr = 'coter.luggage.official' + '@' + 'gmail.com';
  const mailtoUrl =
    'mailto:' +
    emailAddr +
    '?subject=' +
    encodeURIComponent(
      `Pesanan Website COTER ${generatedInvoice ? `[${generatedInvoice}] ` : ''}- ${
        customerName || 'Pelanggan'
      }`
    ) +
    '&body=' +
    encodeURIComponent(buildOrderMessage());

  return (
    <section
      id="pemesanan-resmi"
      aria-labelledby="heading-pemesanan"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0A0A0C] border-t border-white/10"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase text-[#94A3B8] mb-3">
            TOKO &amp; RESERVASI RESMI COTER LUGGAGE OFFICIAL
          </span>
          <h2
            id="heading-pemesanan"
            className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4"
          >
            Keranjang Belanja &amp; Pemesanan Langsung
          </h2>
          <p className="text-[#CBD5E1] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Masukkan <strong>COTER Premium (Ready Stock)</strong> ke keranjang belanja atau
            amankan kuota <strong>COTER Exclusive (Limited Edition)</strong>, lalu pilih metode
            pembayaran QRIS, DANA, atau Transfer Bank.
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 rounded-2xl bg-[#141418] border border-white/15 p-6 sm:p-8 space-y-6">
            <div>
              <label className="block text-sm font-semibold text-white mb-3">
                1. Pilih Seri Koper Pintar
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleSeriesChange('premium')}
                  className={`p-4 rounded-xl border text-left transition cursor-pointer ${
                    selectedSeries === 'premium'
                      ? 'bg-white text-[#0A0A0C] border-white'
                      : 'bg-[#0E0E12] text-[#E2E8F0] border-white/15 hover:border-white/40'
                  }`}
                >
                  <span
                    className={`inline-block text-[10px] font-bold tracking-wider px-2 py-0.5 rounded mb-2 ${
                      selectedSeries === 'premium'
                        ? 'bg-[#0A0A0C] text-white'
                        : 'bg-white/10 text-[#CBD5E1]'
                    }`}
                  >
                    READY STOCK • REGULER
                  </span>
                  <div className="text-base font-bold">COTER Premium Series</div>
                  <div
                    className={`text-xs font-semibold mt-1 ${
                      selectedSeries === 'premium' ? 'text-[#0F172A]' : 'text-[#94A3B8]'
                    }`}
                  >
                    {formatRupiah(PREMIUM_PRICE)} / unit
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleSeriesChange('exclusive')}
                  className={`p-4 rounded-xl border text-left transition cursor-pointer ${
                    selectedSeries === 'exclusive'
                      ? 'bg-white text-[#0A0A0C] border-white'
                      : 'bg-[#0E0E12] text-[#E2E8F0] border-white/15 hover:border-white/40'
                  }`}
                >
                  <span
                    className={`inline-block text-[10px] font-bold tracking-wider px-2 py-0.5 rounded mb-2 ${
                      selectedSeries === 'exclusive'
                        ? 'bg-[#0A0A0C] text-white'
                        : 'bg-white/10 text-[#CBD5E1]'
                    }`}
                  >
                    LIMITED EDITION • BATCH
                  </span>
                  <div className="text-base font-bold">COTER Exclusive Series</div>
                  <div
                    className={`text-xs font-semibold mt-1 ${
                      selectedSeries === 'exclusive' ? 'text-[#0F172A]' : 'text-[#94A3B8]'
                    }`}
                  >
                    {formatRupiah(EXCLUSIVE_PRICE)} / unit
                  </div>
                </button>
              </div>
            </div>

            {selectedSeries === 'exclusive' && (
              <div className="rounded-xl bg-[#0E0E12] border border-white/25 p-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-white">
                    ★ JALUR AKSES LIMITED EDITION / MEMBER
                  </span>
                  <span className="text-xs text-[#94A3B8]">Kuota Terbatas</span>
                </div>
                <select
                  aria-label="Jalur Akses Limited Edition"
                  value={exclusiveAccess}
                  onChange={(e) => setExclusiveAccess(e.target.value)}
                  className="w-full rounded-xl bg-[#141418] border border-white/20 px-4 py-3 text-sm text-white focus:outline-none focus:border-white"
                >
                  {exclusiveAccessOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-white mb-2">
                  2. Pilih Warna
                </label>
                <select
                  aria-label="Pilih Warna Koper"
                  value={selectedColor}
                  onChange={(e) => setSelectedColor(e.target.value)}
                  className="w-full rounded-xl bg-[#0E0E12] border border-white/20 px-4 py-3.5 text-base text-white focus:outline-none focus:border-white"
                >
                  {(selectedSeries === 'premium' ? premiumColors : exclusiveColors).map((color) => (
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

            <button
              type="button"
              onClick={handleAddToCart}
              className="w-full rounded-xl bg-[#1E1E24] border border-white/30 text-white py-3.5 px-5 text-base font-bold hover:bg-white hover:text-[#0A0A0C] transition cursor-pointer"
            >
              + Masukkan ke Keranjang Belanja ({formatRupiah(
                (selectedSeries === 'premium' ? PREMIUM_PRICE : EXCLUSIVE_PRICE) * quantity
              )})
            </button>

            <div className="pt-4 border-t border-white/10 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-white mb-1.5">
                    4. Nama Lengkap Penerima
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Nama lengkap Anda"
                    className="w-full rounded-xl bg-[#0E0E12] border border-white/20 px-4 py-3 text-base text-white placeholder-[#64748B] focus:outline-none focus:border-white"
                  />
                </div>
                <div>
                                    <label className="block text-sm font-semibold text-white mb-1.5">
                    5. Nomor WhatsApp / HP
                  </label>
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="08xxxxxxxxxx"
                    className="w-full rounded-xl bg-[#0E0E12] border border-white/20 px-4 py-3 text-base text-white placeholder-[#64748B] focus:outline-none focus:border-white"
                  />
                </div>
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <label className="block text-sm font-semibold text-white">
                    6. Alamat Lengkap Pengiriman (Jalan, RT/RW, Kecamatan, Kota, Kode Pos)
                  </label>
                <button
                    type="button"
                    onClick={handleDetectLiveLocation}
                    className="text-xs font-semibold text-white underline underline-offset-4 hover:text-[#CBD5E1] cursor-pointer"
                  >
                    {locatingGps
                      ? 'Mendeteksi GPS Anda...'
                      : liveCoords
                      ? `✓ Lokasi GPS Terkunci (${liveCoords}) ↗`
                      : 'Deteksi Lokasi Live di Google Maps ↗'}
                  </button>  
                  
                </div>
                <textarea
                  rows={2}
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  placeholder="Contoh: Jl. Tuparev No. 12, Nagasari, Kec. Karawang Barat, Kab. Karawang 41312"
                  className="w-full rounded-xl bg-[#0E0E12] border border-white/20 px-4 py-2.5 text-base text-white placeholder-[#64748B] focus:outline-none focus:border-white"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#141418] border border-white/15 p-6 sm:p-7 space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h3 className="text-lg font-bold text-white">Keranjang Anda ({cart.length})</h3>
              <span className="text-xs text-[#94A3B8]">Garansi Resmi 1 Tahun</span>
            </div>

            {cart.length === 0 ? (
              <div className="rounded-xl bg-[#0E0E12] border border-dashed border-white/15 p-6 text-center text-sm text-[#94A3B8]">
                Keranjang masih kosong. Pilih seri &amp; warna koper di sebelah kiri lalu tekan{' '}
                <strong className="text-white">+ Masukkan ke Keranjang Belanja</strong>.
              </div>
            ) : (
              <div className="space-y-3">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl bg-[#0E0E12] border border-white/10 p-3.5 flex items-start justify-between gap-3"
                  >
                    <div>
                      <div className="text-sm font-bold text-white">{item.name}</div>
                      <div className="text-xs text-[#94A3B8] mt-0.5">
                        Warna: {item.color} · {item.quantity} unit
                      </div>
                      {item.accessNote && (
                        <div className="text-[11px] text-[#CBD5E1] mt-1">★ {item.accessNote}</div>
                      )}
                      <div className="text-sm font-semibold text-white mt-1.5">
                        {formatRupiah(item.unitPrice * item.quantity)}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveCartItem(item.id)}
                      className="text-xs text-[#94A3B8] hover:text-white underline cursor-pointer"
                    >
                      Hapus
                    </button>
                  </div>
                ))}

                <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                  <span className="text-sm font-medium text-[#CBD5E1]">Subtotal Produk</span>
                  <span className="text-xl font-bold text-white">{formatRupiah(totalAmount)}</span>
                </div>
              </div>
            )}

            <div className="space-y-2.5">
              <label className="block text-sm font-semibold text-white">
                7. Metode Pembayaran Resmi
              </label>
              {paymentChannels.map((channel) => (
                <button
                  key={channel.id}
                  type="button"
                  onClick={() => setSelectedPayment(channel.id)}
                  className={`w-full p-3.5 rounded-xl border text-left transition cursor-pointer ${
                    selectedPayment === channel.id
                      ? 'bg-white/10 border-white text-white'
                      : 'bg-[#0E0E12] border-white/10 text-[#CBD5E1] hover:border-white/30'
                  }`}
                >
                  <div className="text-sm font-bold">{channel.label}</div>
                  <div className="text-xs text-[#94A3B8] mt-0.5">{channel.detail}</div>
                </button>
              ))}
            </div>

            <div className="space-y-3 pt-2">
              <button
                type="button"
                onClick={handleCreateOrderInvoice}
                className="w-full rounded-xl bg-white text-[#0A0A0C] py-3.5 px-5 text-base font-bold hover:bg-[#E2E8F0] transition cursor-pointer"
              >
                Buat Invoice Checkout di Web
              </button>

              {generatedInvoice && (
                <div className="rounded-xl bg-[#0E0E12] border border-white/30 p-4 sm:p-5 space-y-4 text-xs sm:text-sm text-[#CBD5E1]">
                  <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                    <span className="font-bold text-white">
                      ✓ Referensi Invoice: {generatedInvoice}
                    </span>
                    <span className="font-bold text-white">{formatRupiah(totalAmount)}</span>
                  </div>

                  {hasExclusiveItem ? (
                    <p>
                      Karena terdapat item <strong>COTER Exclusive (Limited Edition)</strong>,
                      mohon konfirmasi ketersediaan slot batch ke WhatsApp/Email di bawah sebelum
                      melakukan transfer pembayaran.
                    </p>
                  ) : (
                    <div className="space-y-3 text-center">
                      <p className="text-left">
                        Silakan pindai kode pembayaran resmi di bawah ini sesuai nominal{' '}
                        <strong>{formatRupiah(totalAmount)}</strong> (ongkos kirim berasuransi
                        dari Karawang dikonfirmasi admin):
                      </p>
                      <div className="inline-block rounded-xl bg-white p-3">
                        <img
                          src="/dana-qr-coter.png"
                          alt="QR Pembayaran Resmi Coter Luggage Official"
                          className="w-44 h-44 object-contain mx-auto"
                        />
                      </div>
                      <div className="rounded-lg bg-[#141418] border border-white/15 p-3 text-center">
                        <p className="text-xs text-[#94A3B8]">
                          Metode Terpilih: {currentPaymentObj.label}
                        </p>
                        <p className="text-sm font-bold text-white mt-0.5">
                          Official Account COTER • 089525919988
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center rounded-xl bg-[#1E1E24] border border-white/25 text-white py-3.5 px-5 text-sm font-bold hover:bg-white/10 transition"
              >
                Kirim Bukti Bayar &amp; Konfirmasi via WhatsApp (089525919988)
              </a>

              <a
                href={mailtoUrl}
                className="w-full flex items-center justify-center rounded-xl bg-[#1E1E24] border border-white/15 text-[#CBD5E1] py-3 px-5 text-xs sm:text-sm font-semibold hover:text-white transition"
              >
                Kirim Rincian Checkout via Email Resmi
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

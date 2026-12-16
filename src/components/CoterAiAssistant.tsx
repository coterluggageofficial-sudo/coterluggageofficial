import { useState, useRef, useEffect } from 'react';
import { Bot, MessageCircle, Send, Sparkles, X } from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  time: string;
}

const QUICK_QUESTIONS = [
  'Harga & perbedaan COTER Premium vs Exclusive?',
  'Apakah aman masuk kabin / bagasi pesawat IATA?',
  'Kuat menahan beban berapa kg & garansinya?',
  'Lokasi pengiriman & cara pesan di web?',
];

function getTimeNow() {
  return new Date().toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function generateCoterAiReply(question: string): string {
  const q = question.toLowerCase();

  if (q.includes('harga') || q.includes('beda') || q.includes('perbedaan') || q.includes('seri') || q.includes('warna')) {
    return (
      'COTER memiliki 2 lini unggulan:\n' +
      '1. COTER Premium Series (Rp 4.950.000): Koper pintar tarik/dorong dengan layar navigasi Maps 6 inci (14×8 cm), tombol fisik, port USB-C, roda 360° senyap. Tersedia 5 warna: Hitam, Biru Navy, Abu Silver, Soft Pink, & Soft Yellow.\n' +
      '2. COTER Exclusive Series Limited Edition (Rp 8.950.000): Koper elektrik motor mini yang bisa dikendarai (kecepatan hingga 13 km/jam, motor 250W, setang rem/gas, kursi ergonomis, & lampu LED). Tersedia 2 warna: Deep Burgundy & Graphite Grey.'
    );
  }

  if (q.includes('pesawat') || q.includes('kabin') || q.includes('bagasi') || q.includes('iata') || q.includes('baterai') || q.includes('xray') || q.includes('x-ray')) {
    return (
      '100% Aman & Sesuai Regulasi Penerbangan Sipil (IATA & FAA):\n' +
      '• Kapasitas baterai lithium COTER adalah 37V / 1.980 mAh = 73,26 Wh (jauh di bawah batas maksimal 100 Wh).\n' +
      '• Sistem baterai lepas-pasang (removable) dapat dilepas dalam 5 detik saat pemeriksaan X-Ray.\n' +
      '• Jika total berat koper + barang melebihi kuota kabin 7 kg maskapai, cukup lepas modul baterai 73,26 Wh untuk dibawa ke kabin, sementara bodi koper masuk ke Bagasi Tercatat secara legal.'
    );
  }

  if (q.includes('kuat') || q.includes('beban') || q.includes('berat') || q.includes('roda') || q.includes('rangka') || q.includes('jomplang')) {
    return (
      'Data Rekayasa Mekanik COTER Exclusive:\n' +
      '• Rangka: 6-Series Aviation-Grade Aluminum Alloy menyatu dengan sasis bawah + cangkang Bayer PC/ABS.\n' +
      '• Berat Kosong & Daya Angkut: Berat kosong 9,4 kg (20 inci) dengan daya angkut maksimal hingga 110 kg (kuat menopang orang dewasa + isi baju sekaligus).\n' +
      '• Stabilitas Roda: 65%–70% titik berat duduk berada di belakang dan ditopang poros ganda lebar (solid steel axle) anti-copot & anti-jomplang.'
    );
  }

  if (q.includes('garansi') || q.includes('rusak') || q.includes('servis') || q.includes('aman')) {
    return (
      'Setiap pembelian di Coter Luggage Official dilindungi Garansi Resmi 1 Tahun meliputi modul elektronik, layar Maps 6 inci, motor penggerak elektrik, serta sistem baterai. Pengiriman menggunakan kemasan double-wall box, foam guard, dan asuransi penuh.'
    );
  }

  if (q.includes('pesan') || q.includes('beli') || q.includes('bayar') || q.includes('kirim') || q.includes('lokasi') || q.includes('karawang')) {
    return (
      'Pemesanan dapat dilakukan langsung melalui bagian "Keranjang Belanja & Pemesanan" di website ini (mendukung Deteksi Lokasi GPS Live, cek kelayakan maskapai, dan pembayaran QRIS / DANA / Transfer Bank).\n' +
      'Pusat operasional kami berlokasi di Karawang, Jawa Barat dengan pengiriman aman ke seluruh Indonesia.'
    );
  }

  if (q.includes('tim') || q.includes('ceo') || q.includes('siapa') || q.includes('perusahaan') || q.includes('manajemen')) {
    return (
      'Coter Luggage Official (Coter Smart Luggage Indonesia) dikelola oleh tim manajemen resmi:\n' +
      '• Alya Sabita — CEO\n' +
      '• Desni Anriyepna Butar Butar — CPO\n' +
      '• Madinatul Musyarofah Al Ansyariah — COO\n' +
      '• Nabila Maulidia — CFO\n' +
      '• Sofi Nurazizah Yahya — CMO'
    );
  }

  return (
    'Terima kasih telah menghubungi Asisten Virtual Coter Luggage Official. Saya dapat membantu menjelaskan:\n' +
    '• Harga & perbedaan COTER Premium vs COTER Exclusive\n' +
    '• Aturan kabin & bagasi pesawat (IATA ≤ 100 Wh)\n' +
    '• Kekuatan rangka aluminium (beban hingga 110 kg)\n' +
    '• Garansi resmi 1 tahun & cara pemesanan dari Karawang.\n\n' +
    'Silakan ketik topik yang ingin Anda tanyakan atau klik salah satu pertanyaan cepat di atas!'
  );
}
export function CoterAiAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      sender: 'bot',
      text: 'Halo! Saya Asisten Virtual Coter Luggage Official. Ada yang bisa saya bantu seputar spesifikasi koper pintar COTER, harga, kekuatan rangka, atau aturan kabin pesawat IATA?',
      time: getTimeNow(),
    },
  ]);

  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const sendMessage = (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: 'u-' + Date.now(),
      sender: 'user',
      text: trimmed,
      time: getTimeNow(),
    };

    const botMsg: ChatMessage = {
      id: 'b-' + (Date.now() + 1),
      sender: 'bot',
      text: generateCoterAiReply(trimmed),
      time: getTimeNow(),
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const whatsappDirectUrl =
    ['https', '://', 'wa.me/6289525919988?s=t&text='].join('') +
    encodeURIComponent(
      'Halo Admin Coter Luggage Official, saya sudah bertanya melalui Asisten AI di website dan ingin melanjutkan konsultasi. Terima kasih.'
    );

  return (
    <>
      {/* Floating AI Assistant Toggle Button (Positioned cleanly above WhatsApp button) */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Tutup Asisten AI COTER' : 'Buka Asisten AI COTER'}
        className="fixed bottom-20 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-[#E2E8F0]/35 bg-[#141418]/95 px-4 py-3 text-xs sm:text-sm font-semibold text-[#F8FAFC] shadow-xl backdrop-blur-md transition-transform duration-150 hover:scale-105 hover:border-[#E2E8F0]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <Sparkles className="h-4 w-4 text-[#E2E8F0] shrink-0" aria-hidden="true" />
        <span>{isOpen ? 'Tutup COTER AI' : 'Tanya COTER AI'}</span>
      </button>

      {/* AI Chat Panel */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Asisten Virtual Coter Luggage Official"
          className="fixed bottom-36 right-4 sm:right-5 z-50 flex w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-[#E2E8F0]/25 bg-[#141418] text-slate-200 shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#E2E8F0]/10 bg-[#0A0A0C] px-4 py-3.5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0]/20 bg-[#141418] text-[#F8FAFC]">
                <Bot className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-xs sm:text-sm font-semibold text-[#F8FAFC]">
                  COTER AI Assistant
                </h3>
                <p className="text-[11px] text-emerald-400">
                  ● Aktif · Informasi Resmi COTER
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Tutup jendela chat AI"
              className="rounded-lg p-1.5 text-slate-400 hover:bg-[#141418] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex max-h-72 flex-col gap-3 overflow-y-auto p-4 text-xs sm:text-sm">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#E2E8F0] text-[#0A0A0C] font-medium rounded-br-sm'
                      : 'border border-[#E2E8F0]/15 bg-[#0A0A0C] text-slate-200 rounded-bl-sm'
                  }`}
                >
                  {msg.text}
                </div>
                <span className="mt-1 text-[10px] text-slate-500">{msg.time}</span>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          {/* Quick Prompt Chips */}
          <div className="border-t border-[#E2E8F0]/10 bg-[#0A0A0C]/60 px-3 py-2">
            <div className="flex gap-1.5 overflow-x-auto pb-1">
              {QUICK_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendMessage(q)}
                  className="whitespace-nowrap shrink-0 rounded-full border border-[#E2E8F0]/20 bg-[#141418] px-2.5 py-1 text-[11px] text-slate-300 hover:border-[#E2E8F0]/50 hover:text-white"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Input Box */}
          <form
            onSubmit={handleFormSubmit}
            className="flex items-center gap-2 border-t border-[#E2E8F0]/10 bg-[#0A0A0C] p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Tulis pertanyaan tentang koper COTER..."
              className="flex-1 rounded-lg border border-[#E2E8F0]/20 bg-[#141418] px-3 py-2 text-xs sm:text-sm text-white placeholder-slate-500 focus:border-[#E2E8F0] focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Kirim pertanyaan"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E2E8F0] text-[#0A0A0C] hover:bg-white"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>

          {/* Direct Human Admin Fallback */}
          <div className="border-t border-[#E2E8F0]/10 bg-[#141418] px-3 py-2 text-center">
            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-300 hover:text-white underline underline-offset-4"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>Ingin bicara langsung dengan Admin WhatsApp COTER?</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}

import { useState } from 'react';
import { ChevronDown, ExternalLink, ShieldCheck } from 'lucide-react';
import { COMPARISON_ROWS, FAQ_ITEMS } from '../data/coterData';

const ENGINEERING_FAQ_ITEMS = [
  {
    id: 'kekuatan-rangka-dan-daya-angkut-110kg',
    category: 'Struktur Mekanik & Beban',
    question: 'Apakah koper elektrik COTER Exclusive benar-benar kuat diduduki orang dewasa beserta isi pakaian di dalamnya?',
    answer:
      'Ya, terukur secara rekayasa mekanik. COTER Exclusive menggunakan rangka internal 6-Series Aviation-Grade Aluminum Alloy (paduan aluminium kelas penerbangan) yang menyatu langsung dengan sasis poros bawah dan cangkang Bayer PC+ABS tahan tekanan. Dengan berat kosong 9,4 kg (dimensi kabin 20 inci: 550 × 360 × 240 mm), koper ini memiliki kapasitas daya angkut maksimal hingga 110 kg—mampu menopang pengendara dewasa (75–85 kg) sekaligus isi pakaian (15–20 kg) tanpa melengkung.',
  },
  {
    id: 'geometri-roda-depan-belakang-anti-jomplang',
    category: 'Desain Roda & Stabilitas',
    question: 'Mengapa ukuran dan posisi roda depan berbeda dengan roda belakang, dan apakah aman dari risiko jomplang atau copot?',
    answer:
      'Konfigurasi ini mengikuti hukum fisika titik berat (Center of Gravity) kendaraan mikro. Saat pengendara duduk di atas koper, sekitar 65%–70% titik berat tubuh bertumpu di bagian tengah ke belakang. Oleh karena itu, roda belakang dirancang dengan poros ganda (dual rear wheels) dan tapak lebar yang menempel pada as baja pejal (solid steel axle) anti-copot untuk mencegah miring/jungkir, sementara roda depan berfungsi sebagai roda kemudi dan motor penggerak 250W agar sudut belok tetap lincah di lorong bandara.',
  },
  {
    id: 'aturan-kabin-vs-bagasi-tercatat-iata',
    category: 'Regulasi Bandara & Maskapai',
    question: 'Bagaimana jika berat total koper elektrik + isi baju melebihi batas bagasi kabin 7 kg maskapai?',
    answer:
      'Sesuai regulasi keselamatan penerbangan sipil internasional (IATA & FAA), koper pintar/elektrik dengan baterai removable 37V / 1.980 mAh (73,26 Wh ≤ 100 Wh) tetap 100% legal dibawa terbang. Jika total berat melebihi kuota kabin 7 kg maskapai, penumpang cukup melepas modul baterai 73,26 Wh dari slotnya dalam 5 detik: bodi koper (tanpa baterai) masuk ke Bagasi Tercatat (Checked Baggage), sedangkan modul baterai 73,26 Wh dibawa oleh penumpang ke dalam kabin pesawat.',
  },
];

const OFFICIAL_REGULATION_SOURCES = [
  {
    title: 'IATA — Lithium Battery & Smart Luggage Guidance (Resmi Internasional)',
    url: ['https', '://', 'www.iata.org/en/programs/cargo/dgr/lithium-batteries/'].join(''),
    detail: 'Standar resmi batas energi baterai lithium ≤ 100 Wh dan kewajiban baterai removable.',
  },
  {
    title: 'IATA Passenger Guidance — Lithium Batteries & Smart Bags (PDF Resmi)',
    url: ['https', '://', 'www.iata.org/contentassets/6fea26dd84d24b26a7a1fd5788561d6e/passenger-lithium-battery.pdf'].join(''),
    detail: 'Panduan resmi penumpang pesawat untuk melepas baterai removable ≤ 100 Wh ke kabin saat koper masuk bagasi tercatat.',
  },
];

export function ComparisonAndFaqSection() {
  const allFaqItems = [...FAQ_ITEMS, ...ENGINEERING_FAQ_ITEMS];
  const [openFaqId, setOpenFaqId] = useState<string | null>(allFaqItems[0].id);

  return (
    <>
      {/* Comparison Table Section */}
      <section
        id="keamanan-kabin"
        className="border-b border-[#E2E8F0]/10 bg-[#141418] py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.24em] text-[#CBD5E1] uppercase">
              Komparasi Resmi
            </p>
            <h2 className="font-display mt-3 text-3xl sm:text-4xl font-semibold text-[#F8FAFC]">
              COTER Premium vs COTER Exclusive
            </h2>
            <p className="mt-3 text-base text-slate-300 leading-relaxed">
              Bandingkan spesifikasi kedua seri Coter Luggage Official sebelum menentukan teman
              perjalanan Anda.
            </p>
          </div>

          <div className="mt-10 overflow-x-auto rounded-xl border border-[#E2E8F0]/15 bg-[#0A0A0C]">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E2E8F0]/15 bg-[#18181D]">
                  <th scope="col" className="px-6 py-4 font-semibold text-slate-300 w-1/4">
                    Aspek Spesifikasi
                  </th>
                  <th scope="col" className="px-6 py-4 font-display text-base font-semibold text-[#F8FAFC] w-[37.5%]">
                    COTER Premium Series
                  </th>
                  <th scope="col" className="px-6 py-4 font-display text-base font-semibold text-[#F8FAFC] w-[37.5%]">
                    COTER Exclusive Series
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]/10">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.aspect} className="hover:bg-[#141418]/70 transition-colors">
                    <th scope="row" className="px-6 py-4 font-medium text-slate-400 align-top">
                      {row.aspect}
                    </th>
                    <td className="px-6 py-4 text-slate-200 align-top leading-relaxed">
                      {row.premium}
                    </td>
                    <td className="px-6 py-4 text-slate-200 align-top leading-relaxed">
                      {row.exclusive}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section
        id="faq"
        className="border-b border-[#E2E8F0]/10 bg-[#0A0A0C] py-16 lg:py-20"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-medium tracking-[0.24em] text-[#CBD5E1] uppercase">
              Pertanyaan Umum &amp; Validasi Teknik
            </p>
            <h2 className="font-display mt-3 text-3xl sm:text-4xl font-semibold text-[#F8FAFC]">
              Informasi Teknis, Regulasi Kabin &amp; Garansi
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Jawaban terukur mengenai daya angkut rangka aluminium 110 kg, stabilitas roda,
              baterai removable 73,26 Wh (≤ 100 Wh) saat X-Ray, hingga pengiriman seluruh Indonesia.
            </p>
          </div>

          <div className="mt-10 divide-y divide-[#E2E8F0]/10 rounded-xl border border-[#E2E8F0]/15 bg-[#141418]">
            {allFaqItems.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className="px-5 py-4 sm:px-7 sm:py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    className="flex w-full items-start justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2E8F0] rounded"
                  >
                    <div>
                      <span className="text-xs font-medium text-slate-400">
                        {item.category}
                      </span>
                      <h3 className="mt-1 text-base sm:text-lg font-semibold text-[#F8FAFC]">
                        {item.question}
                      </h3>
                    </div>
                    <ChevronDown
                      className={`mt-2 h-5 w-5 shrink-0 text-[#CBD5E1] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={`faq-panel-${item.id}`}
                      className="mt-3 text-sm leading-relaxed text-slate-300 pr-8"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Official Verifiable Aviation References */}
          <div className="mt-8 rounded-xl border border-[#E2E8F0]/15 bg-[#141418] p-5 sm:p-6">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#E2E8F0] uppercase mb-3">
              <ShieldCheck className="h-4 w-4 text-[#CBD5E1]" aria-hidden="true" />
              <span>Sumber Rujukan Regulasi Penerbangan Resmi (Dapat Ditelusuri)</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {OFFICIAL_REGULATION_SOURCES.map((source) => (
                <a
                  key={source.title}
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-lg border border-[#E2E8F0]/10 bg-[#0A0A0C] p-4 hover:border-[#E2E8F0]/40 transition flex flex-col justify-between gap-1.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs sm:text-sm font-semibold text-[#F8FAFC] group-hover:underline">
                      {source.title}
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">{source.detail}</p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

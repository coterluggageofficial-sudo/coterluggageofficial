import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { COMPARISON_ROWS, FAQ_ITEMS } from '../data/coterData';

export function ComparisonAndFaqSection() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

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
              Bandingkan spesifikasi kedua seri Coter Smart Luggage sebelum menentukan teman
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
              Pertanyaan Umum
            </p>
            <h2 className="font-display mt-3 text-3xl sm:text-4xl font-semibold text-[#F8FAFC]">
              Informasi Teknis, Regulasi Kabin &amp; Garansi
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Jawaban lengkap mengenai layar Maps 6&quot;, baterai removable ≤ 100 Wh saat X-Ray,
              hingga pengiriman seluruh Indonesia.
            </p>
          </div>

          <div className="mt-10 divide-y divide-[#E2E8F0]/10 rounded-xl border border-[#E2E8F0]/15 bg-[#141418]">
            {FAQ_ITEMS.map((item) => {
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
        </div>
      </section>
    </>
  );
}

interface Article {
  id: string;
  category: string;
  readTime: string;
  date: string;
  title: string;
  excerpt: string;
  content: string[];
  keywords: string[];
}

const articles: Article[] = [
  {
    id: 'aturan-baterai-koper-elektrik-kabin-pesawat',
    category: 'Regulasi Penerbangan',
    readTime: '4 Menit Baca',
    date: '1 Desember 2026',
    title: 'Aturan Koper Elektrik dan Koper Pintar Masuk Kabin Pesawat (Standar IATA)',
    excerpt:
      'Panduan resmi Coter Luggage Official dalam membawa koper pintar layar Maps maupun koper elektrik motor mini agar lolos pemeriksaan X-Ray dan aman masuk kabin pesawat.',
    keywords: ['Coter Luggage Official', 'koper pintar aman kabin pesawat', 'baterai removable 100Wh'],
    content: [
      'Membawa koper pintar (smart luggage) maupun koper elektrik yang dapat dikendarai di bandara kini menjadi solusi favorit para traveler modern. Namun, banyak calon pengguna bertanya mengenai regulasi keselamatan penerbangan sipil di Indonesia maupun internasional.',
      'Berdasarkan standar International Air Transport Association (IATA), koper berteknologi baterai diizinkan masuk ke dalam kabin pesawat dengan dua syarat mutlak: pertama, baterai lithium wajib dapat dilepas dengan mudah (removable battery) tanpa alat bantu khusus; kedua, kapasitas daya baterai tidak melebihi 100 Wh (Watt-hour).',
      'Seluruh lini Coter Luggage Official (Coter Smart Luggage Indonesia)—baik seri COTER Premium maupun COTER Exclusive—telah dirancang menggunakan sistem baterai lepas-pasang berkapasitas ≤ 100 Wh. Saat melewati pemeriksaan keamanan X-Ray atau sebelum memasukkan koper ke kompartemen kabin, Anda cukup melepas modul baterai dalam hitungan detik dan menyimpannya di tas jinjing kabin.',
    ],
  },
  {
    id: 'perbandingan-koper-gps-maps-dan-koper-motor-mini',
    category: 'Panduan Memilih',
    readTime: '5 Menit Baca',
    date: '2 Desember 2026',
    title: 'COTER Premium vs COTER Exclusive: Mana Koper Pintar Terbaik untuk Gaya Perjalanan Anda?',
    excerpt:
      'Ketahui perbedaan detail antara koper pintar layar Maps 6 inci dan koper skuter elektrik yang bisa dikendarai untuk mengejar jadwal transit bandara.',
    keywords: ['Coter Luggage', 'Coter Smart Luggage', 'koper GPS maps', 'koper motor mini elektrik'],
    content: [
      'Memilih koper pintar yang tepat bergantung pada frekuensi perjalanan dan kebutuhan mobilitas Anda di terminal bandara yang luas.',
      'COTER Premium Series hadir bagi traveler yang mengutamakan keanggunan klasik dan kepraktisan. Dilengkapi layar navigasi Maps 6 inci (14 x 8 cm), tombol kontrol fisik intuitif, port pengisian cepat USB-C, serta 5 pilihan warna berkelas (Hitam, Biru Navy, Abu Silver, Soft Pink, dan Soft Yellow), seri ini sangat ideal untuk perjalanan bisnis singkat maupun liburan keluarga.',
      'Sementara itu, COTER Exclusive Series dirancang sebagai koper elektrik motor mini edisi terbatas (Limited Edition) yang dapat dikendarai langsung. Dengan setang kontrol akselerasi dan pengereman presisi, kursi ergonomis yang nyaman, lampu indikator LED vertikal, serta dua warna ikonik (Deep Burgundy dan Graphite Grey), seri ini memangkas waktu tempuh antar-gate bandara secara signifikan tanpa menguras tenaga.',
    ],
  },
  {
    id: 'tips-merawat-koper-pintar-dan-baterai-lithium',
    category: 'Perawatan Produk',
    readTime: '3 Menit Baca',
    date: '3 Desember 2026',
    title: '5 Cara Merawat Koper Pintar & Baterai Elektrik Agar Awet Bertahun-Tahun',
    excerpt:
      'Langkah perawatan sederhana dari tim teknis Coter Luggage Official untuk menjaga performa layar Maps 6 inci, motor penggerak elektrik, serta daya tahan baterai koper Anda.',
    keywords: ['perawatan koper pintar', 'Coter Luggage Official Indonesia', 'garansi resmi 1 tahun'],
    content: [
      'Perangkat elektronik terintegrasi pada smart luggage memerlukan perawatan ringan namun konsisten agar performanya selalu optimal setiap kali Anda bepergian.',
      '1. Hindari membiarkan baterai kosong total (0%) dalam waktu lama. Jika koper tidak digunakan lebih dari satu bulan, simpan baterai pada kapasitas sekitar 50%–70% di tempat sejuk dan kering.',
      '2. Bersihkan bodi koper dan layar Maps 6 inci menggunakan kain mikrofiber lembut yang sedikit dibasahi air bersih, hindari cairan kimia keras. Pastikan penutup port USB-C dan slot baterai selalu tertutup rapat saat tidak dipakai agar terhindar dari debu maupun percikan air.',
    ],
  },
];

const OFFICIAL_BLOG_URL = ['https', '://', 'cotersmartluggage', '.', 'blogspot', '.', 'com', '/'].join('');

const buildArticleWhatsAppUrl = (articleTitle: string) =>
  ['https:/', 'wa.me', '6289525919988?s=t&text='].join('/') +
  encodeURIComponent(
    `Halo Tim Resmi Coter Luggage Official, saya baru saja membaca artikel "${articleTitle}" di website resmi COTER dan ingin berkonsultasi lebih lanjut. Terima kasih.`
  );

export function BlogSeoSection() {
  return (
    <section
      id="jurnal-traveler"
      aria-labelledby="heading-jurnal"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0E0E12] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-block text-xs font-semibold tracking-[0.25em] uppercase text-[#94A3B8] mb-3">
            JURNAL &amp; PANDUAN SMART TRAVELER — COTER LUGGAGE OFFICIAL
          </span>
          <h2
            id="heading-jurnal"
            className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4"
          >
            Wawasan &amp; Regulasi Koper Pintar
          </h2>
          <p className="text-[#94A3B8] text-base sm:text-lg">
            Pelajari aturan penerbangan IATA, tips perawatan baterai removable, dan panduan
            memilih seri Coter Luggage Official yang paling sesuai untuk perjalanan Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {articles.map((article) => (
            <article
              key={article.id}
              className="flex flex-col justify-between rounded-2xl bg-[#141418] border border-white/10 p-6 sm:p-7 hover:border-white/25 transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-[#94A3B8] mb-4">
                  <span className="px-3 py-1 rounded-full bg-white/5 text-[#E2E8F0] font-medium">
                    {article.category}
                  </span>
                  <span>{article.readTime}</span>
                </div>

                <h3 className="text-xl font-semibold text-white mb-3 leading-snug">
                  {article.title}
                </h3>

                <p className="text-sm text-[#94A3B8] leading-relaxed mb-5">
                  {article.excerpt}
                </p>

                <details className="group border-t border-white/10 pt-4">
                  <summary className="list-none flex items-center justify-between text-sm font-medium text-white hover:text-[#CBD5E1] cursor-pointer">
                    <span>Baca Artikel Lengkap</span>
                    <span className="transition-transform group-open:rotate-180">▼</span>
                  </summary>
                  <div className="mt-4 space-y-3 text-sm text-[#CBD5E1] leading-relaxed">
                    {article.content.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                    <div className="pt-3 flex flex-wrap gap-1.5">
                      {article.keywords.map((kw) => (
                        <span
                          key={kw}
                          className="text-xs px-2.5 py-1 rounded bg-white/5 text-[#94A3B8]"
                        >
                          #{kw}
                        </span>
                      ))}
                    </div>
                  </div>
                </details>
              </div>

              <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs text-[#64748B]">{article.date}</span>
                <a
                  href={buildArticleWhatsAppUrl(article.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-white hover:text-[#CBD5E1] underline underline-offset-4"
                >
                  Konsultasi WA &rarr;
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href={OFFICIAL_BLOG_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-[#141418] px-6 py-3 text-sm font-semibold text-white hover:border-white/50 hover:bg-white/5 transition"
          >
            <span>Baca Seluruh Jurnal Perjalanan di Blog Resmi COTER &rarr;</span>
          </a>
        </div>
      </div>
    </section>
  );
}

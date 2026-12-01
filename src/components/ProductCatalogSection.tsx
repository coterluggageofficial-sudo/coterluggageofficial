import { Check, MessageCircle } from 'lucide-react';
import { PRODUCTS, type ProductSeries } from '../data/coterData';
import { buildWhatsAppUrl } from '../utils/coterLogic';
import { ResilientImage } from './ResilientImage';

interface ProductCatalogSectionProps {
  selectedColors: Record<'premium' | 'exclusive', string>;
  onSelectColor: (seriesId: 'premium' | 'exclusive', colorId: string) => void;
}

function ProductSeriesCard({
  product,
  selectedColorId,
  onSelectColor,
}: {
  product: ProductSeries;
  selectedColorId: string;
  onSelectColor: (colorId: string) => void;
}) {
  const activeVariant =
    product.variants.find((v) => v.id === selectedColorId) ?? product.variants[0];

  const shortSeriesName =
    product.id === 'premium' ? 'COTER Premium' : 'COTER Exclusive';
  const whatsappHref = buildWhatsAppUrl(product.name, activeVariant.name);

  return (
    <article className="flex flex-col rounded-xl border border-[#E2E8F0]/15 bg-[#141418] p-5 sm:p-7">
      {/* Header Metadata & Title */}
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E2E8F0]/10 pb-4">
        <div>
          <p className="text-xs font-medium tracking-[0.2em] text-slate-400 uppercase">
            {product.seriesCode} · {product.subtitle}
          </p>
          <h3 className="font-display mt-1.5 text-2xl font-semibold text-[#F8FAFC]">
            {product.name}
          </h3>
        </div>
        <div className="text-left sm:text-right">
          <p className="text-xs text-slate-400">Harga Resmi</p>
          <p className="font-mono-tabular text-lg font-semibold text-[#E2E8F0]">
            {product.priceDisplay}
          </p>
        </div>
      </div>

      {/* Product Image Studio Stage + Dynamic Figcaption */}
      <figure className="mt-5">
        <div className="relative overflow-hidden rounded-lg border border-[#E2E8F0]/15 bg-[#F4F6F8] p-4 sm:p-6">
          <ResilientImage
            src={activeVariant.image}
            alt={activeVariant.alt}
            fallbackTitle={activeVariant.figcaption}
            className="mx-auto aspect-[4/3] w-full max-w-[380px] transition-opacity duration-200"
            imgClassName="h-full w-full object-contain mix-blend-multiply"
          />
        </div>
        <figcaption
          data-testid={`figcaption-${product.id}`}
          className="mt-3 rounded-lg border border-[#E2E8F0]/10 bg-[#0A0A0C] px-3.5 py-2.5 text-xs font-medium text-[#E2E8F0]"
        >
          {activeVariant.figcaption}
        </figcaption>
      </figure>

      {/* Interactive Color Picker */}
      <div className="mt-5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-slate-300">
            Pilihan Warna ({product.variants.length} Varian)
          </span>
          <span className="font-semibold text-[#F8FAFC]">
            Terpilih: {activeVariant.name}
          </span>
        </div>

        <div
          className="mt-3 flex flex-wrap gap-2.5"
          role="group"
          aria-label={`Pilih warna ${product.name}`}
        >
          {product.variants.map((variant) => {
            const isSelected = variant.id === activeVariant.id;
            return (
              <button
                key={variant.id}
                type="button"
                onClick={() => onSelectColor(variant.id)}
                aria-pressed={isSelected}
                aria-label={`Pilih warna ${variant.name} untuk ${product.name}`}
                className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                  isSelected
                    ? 'border-[#E2E8F0] bg-[#1B1B21] text-white'
                    : 'border-[#E2E8F0]/15 bg-[#0A0A0C] text-slate-300 hover:border-[#E2E8F0]/40 hover:text-white'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="h-3.5 w-3.5 rounded-full border border-white/30 shrink-0"
                  style={{ backgroundColor: variant.hex }}
                />
                <span>{variant.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Product Summary & Highlights */}
      <p className="mt-5 text-sm leading-relaxed text-slate-300">{product.summary}</p>

      <ul className="mt-4 space-y-2 border-t border-[#E2E8F0]/10 pt-4">
        {product.highlights.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
            <Check
              className="mt-0.5 h-4 w-4 shrink-0 text-[#CBD5E1]"
              aria-hidden="true"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      {/* Compact Technical Specs Table */}
      <dl className="mt-5 divide-y divide-[#E2E8F0]/10 rounded-lg border border-[#E2E8F0]/10 bg-[#0A0A0C] px-4 py-1 text-xs">
        {product.specs.map((spec) => (
          <div
            key={spec.label}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 py-2.5"
          >
            <dt className="text-slate-400">{spec.label}</dt>
            <dd className="font-medium text-[#E2E8F0] sm:text-right">{spec.value}</dd>
          </div>
        ))}
      </dl>

      {/* Dynamic WhatsApp CTA */}
      <div className="mt-auto pt-6">
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          data-testid={`cta-whatsapp-${product.id}`}
          className="inline-flex w-full items-center justify-center gap-2.5 rounded-lg bg-gradient-to-r from-[#F8FAFC] via-[#E2E8F0] to-[#CBD5E1] px-5 py-3.5 text-sm font-semibold text-[#0A0A0C] transition-transform duration-150 hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="truncate">
            Pesan {shortSeriesName} {activeVariant.name} via WhatsApp
          </span>
        </a>
      </div>
    </article>
  );
}

export function ProductCatalogSection({
  selectedColors,
  onSelectColor,
}: ProductCatalogSectionProps) {
  return (
    <section
      id="koleksi"
      className="border-b border-[#E2E8F0]/10 bg-[#0A0A0C] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.24em] text-[#CBD5E1] uppercase">
            Koleksi Resmi Coter Luggage
          </p>
          <h2 className="font-display mt-3 text-3xl sm:text-4xl font-semibold text-[#F8FAFC]">
            Dua Seri Koper Pintar Untuk Setiap Gaya Perjalanan
          </h2>
          <p className="mt-3 text-base text-slate-300 leading-relaxed">
            Pilih varian warna resmi untuk melihat pratinjau visual dan langsung terhubung ke tim
            konsultasi COTER melalui WhatsApp.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-stretch">
          {PRODUCTS.map((product) => (
            <ProductSeriesCard
              key={product.id}
              product={product}
              selectedColorId={selectedColors[product.id]}
              onSelectColor={(colorId) => onSelectColor(product.id, colorId)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

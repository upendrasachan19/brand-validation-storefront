import { useState } from 'react'
import { Link } from 'react-router-dom'
import { formatINR, type Product } from '../config/brands'
import WaitlistModal, { type Selection } from '../components/WaitlistModal'
import { useStorefront } from '../lib/useStorefront'

function AtelierCard({
  product,
  index,
  sizes,
  onReserve,
  onSizeChosen,
}: {
  product: Product
  index: number
  sizes: string[]
  onReserve: (s: Selection) => void
  onSizeChosen: (p: Product) => void
}) {
  const [size, setSize] = useState('M')
  const [fit, setFit] = useState<'standard' | 'custom'>('standard')
  const number = String(index + 1).padStart(2, '0')

  return (
    <article data-card className="group flex h-full flex-col animate-fade-up" style={{ animationDelay: `${index * 70}ms` }}>
      <Link to={'/atelier/product/' + product.id} aria-label={'View ' + product.name} className="relative block aspect-[3/4] overflow-hidden rounded-none bg-[#ece5da]">
        <img
          src={product.image}
          alt={product.imageAlt}
          loading={index < 3 ? 'eager' : 'lazy'}
          className="h-full w-full object-cover object-top transition duration-[900ms] ease-out group-hover:scale-[1.025]"
        />
        <span className="absolute left-0 top-0 bg-[#14110f] px-3 py-1.5 text-[10px] tracking-[0.3em] text-[#c9b48c]">Nº {number}</span>
        {product.badge && (
          <span className="absolute bottom-0 right-0 bg-[#a88952] px-3 py-1.5 text-[10px] uppercase tracking-[0.26em] text-white">
            {product.badge}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col border-t border-[#a88952]/50 pt-5">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="line-clamp-2 min-h-[3.6rem] font-serif text-[1.45rem] font-normal leading-[1.15] text-[#1c1917]">
            <Link to={'/atelier/product/' + product.id} className="hover:text-[#a88952]">
              {product.name}
            </Link>
          </h3>
          <p className="shrink-0 font-serif text-xl text-[#1c1917]">{formatINR(product.price)}</p>
        </div>
        <p className="mt-1 line-clamp-2 min-h-[2.5rem] text-sm font-light leading-relaxed text-[#1c1917]/60">{product.description}</p>

        <div className="mt-auto pt-5">
          <div className="grid grid-cols-2 border border-[#1c1917]/15" role="tablist" aria-label="Fit type">
            {(['standard', 'custom'] as const).map((f) => (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={fit === f}
                onClick={() => setFit(f)}
                className={`rounded-none px-2 py-2 text-[10px] uppercase tracking-[0.2em] transition ${
                  fit === f ? 'bg-[#14110f] text-[#f6f2eb]' : 'bg-transparent text-[#1c1917]/65 hover:text-[#a88952]'
                }`}
              >
                {f === 'standard' ? 'Standard size' : 'Custom-fit atelier'}
              </button>
            ))}
          </div>

          <div className="mt-3 flex h-10 items-center">
            {fit === 'standard' ? (
              <div className="flex w-full gap-1.5" role="radiogroup" aria-label={`Size for ${product.name}`}>
                {sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    role="radio"
                    aria-checked={size === s}
                    onClick={() => {
                      setSize(s)
                      onSizeChosen(product)
                    }}
                    className={`h-10 flex-1 rounded-none border text-xs transition ${
                      size === s
                        ? 'border-[#1c1917] bg-[#1c1917] text-[#f6f2eb]'
                        : 'border-[#1c1917]/15 text-[#1c1917] hover:border-[#a88952]'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            ) : (
              <p className="w-full border-l-2 border-[#a88952] pl-3 text-xs leading-snug text-[#1c1917]/75">
                Cut to your measurements, confirmed on a complimentary WhatsApp fit check.
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => onReserve({ product, size: fit === 'custom' ? 'Custom' : size, fit })}
            className="mt-4 w-full rounded-none border border-[#14110f] bg-[#14110f] px-5 py-3.5 text-[10px] uppercase tracking-[0.3em] text-[#f6f2eb] transition hover:border-[#a88952] hover:bg-[#a88952]"
          >
            Reserve / Pre-Order
          </button>
        </div>
      </div>
    </article>
  )
}

export default function AtelierStorefront() {
  const { brand, selection, closeModal, handleSizeChosen, handleReserve } = useStorefront('atelier', '#14110f')
  const base = import.meta.env.BASE_URL
  const hero = brand.products[4]

  return (
    <div className="min-h-screen bg-[#f6f2eb] font-sans font-light text-[#1c1917]">
      {/* Dark editorial opening */}
      <div className="bg-[#14110f] text-[#f6f2eb]">
        <div className="border-b border-[#a88952]/25 px-4 py-2 text-center text-[10px] uppercase tracking-[0.34em] text-[#c9b48c]">
          Private first drop · Made to measure · Pan-India & worldwide
        </div>
        <header className="border-b border-[#a88952]/25">
          <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto] items-center px-5 py-5 sm:px-8 md:grid-cols-3 lg:px-12">
            <nav className="hidden gap-8 text-[10px] uppercase tracking-[0.3em] text-[#f6f2eb]/70 md:flex">
              <a href="#collection" className="hover:text-[#c9b48c]">The edit</a>
              <a href="#atelier" className="hover:text-[#c9b48c]">The atelier</a>
            </nav>
            <Link to="/atelier" className="font-serif text-xl tracking-[0.26em] md:text-center md:text-2xl">
              {brand.name}
            </Link>
            <div className="flex justify-end">
              <a
                href="#collection"
                className="border border-[#a88952] px-4 py-2 text-[10px] uppercase tracking-[0.28em] text-[#c9b48c] transition hover:bg-[#a88952] hover:text-[#14110f]"
              >
                Request access
              </a>
            </div>
          </div>
        </header>

        {/* Asymmetric split lookbook hero */}
        <section className="mx-auto grid max-w-7xl gap-10 px-5 pb-16 pt-12 sm:px-8 md:grid-cols-12 md:gap-8 md:pb-24 md:pt-20 lg:px-12">
          <div className="flex flex-col justify-center md:col-span-6 lg:col-span-5 animate-fade-up">
            <p className="text-[10px] uppercase tracking-[0.4em] text-[#a88952]">{brand.eyebrow}</p>
            <h1 className="mt-7 font-serif text-[3rem] font-normal leading-[0.98] sm:text-6xl lg:text-[4.75rem]">
              {brand.heroTitle}
              <br />
              <em className="italic text-[#c9b48c]">{brand.heroAccent}</em>
            </h1>
            <div className="mt-8 h-px w-24 bg-[#a88952]" />
            <p className="mt-8 max-w-md text-[15px] font-light leading-relaxed text-[#f6f2eb]/70">{brand.heroBody}</p>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <a
                href="#collection"
                className="border border-[#f6f2eb] px-8 py-4 text-[10px] uppercase tracking-[0.32em] transition hover:border-[#a88952] hover:bg-[#a88952] hover:text-[#14110f]"
              >
                View the edit
              </a>
              <span className="font-serif text-lg italic text-[#c9b48c]">{brand.priceRange}</span>
            </div>
          </div>

          <div className="relative md:col-span-6 md:col-start-7 lg:col-span-6 lg:col-start-7 animate-fade-up" style={{ animationDelay: '120ms' }}>
            <div className="grid grid-cols-12 items-end gap-4">
              <div className="col-span-8 col-start-5">
                <img
                  src={brand.heroImage}
                  alt={brand.heroImageAlt}
                  className="aspect-[3/4] w-full object-cover object-top"
                />
              </div>
              <div className="col-span-4 col-start-1 row-start-1 -mr-6 self-end pb-10">
                <img
                  src={`${base}images/atelier-1.jpg`}
                  alt="Model wearing a sculpted mirror-work strappy blouse"
                  className="aspect-[3/4] w-full border border-[#a88952]/40 object-cover object-top"
                />
              </div>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-[#a88952]/40 pt-4 text-[10px] uppercase tracking-[0.3em] text-[#f6f2eb]/60">
              <span>Look 05 · {hero.name}</span>
              <span className="text-[#c9b48c]">{formatINR(hero.price)}</span>
            </div>
          </div>
        </section>
      </div>

      {/* Alabaster gallery */}
      <section id="collection" className="mx-auto max-w-7xl scroll-mt-6 px-5 pb-24 pt-20 sm:px-8 lg:px-12 lg:pt-28">
        <div className="grid gap-6 border-b border-[#a88952]/40 pb-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="text-[10px] uppercase tracking-[0.4em] text-[#a88952]">The first drop · Six pieces</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">The Couture Edit</h2>
          </div>
          <p className="text-sm font-light leading-relaxed text-[#1c1917]/65 md:col-span-5 md:text-right">
            Choose a standard size or the Custom-Fit Atelier on each piece, then reserve your place on the private list.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10">
          {brand.products.map((p, i) => (
            <AtelierCard key={p.id} product={p} index={i} sizes={brand.sizes} onReserve={handleReserve} onSizeChosen={handleSizeChosen} />
          ))}
        </div>
      </section>

      {/* Atelier promise */}
      <section id="atelier" className="border-t border-[#a88952]/40 bg-[#14110f] text-[#f6f2eb]">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 md:grid-cols-3 lg:px-12">
          {[
            ['01', 'Made to your measure', 'Standard sizes XS–XXL or fully custom-fit measurements, confirmed on a complimentary WhatsApp fit check.'],
            ['02', 'Handcrafted finishing', 'Mirror work, boning and fine stitching finished by hand, with 1.5-inch inner alteration margins.'],
            ['03', '10–14 day dispatch', 'Each piece is made after your order is confirmed and dispatched in 10–14 days.'],
          ].map(([n, t, b]) => (
            <div key={n} className="border-t border-[#a88952]/50 pt-6">
              <p className="text-[10px] tracking-[0.4em] text-[#a88952]">{n}</p>
              <h3 className="mt-4 font-serif text-3xl">{t}</h3>
              <p className="mt-3 text-sm font-light leading-relaxed text-[#f6f2eb]/65">{b}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="bg-[#14110f] text-[#f6f2eb]">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-2 border-t border-[#a88952]/25 px-5 py-10 text-center text-xs text-[#f6f2eb]/55 sm:px-8">
          <p className="font-serif text-lg tracking-[0.26em] text-[#f6f2eb]">{brand.name}</p>
          <p>{brand.tagline}</p>
          <p>Preview collection for our first drop. Prices in INR. No payment is collected on this page.</p>
        </div>
      </footer>

      {selection && <WaitlistModal brand={brand} selection={selection} onClose={closeModal} />}
    </div>
  )
}

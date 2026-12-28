import { useState } from 'react'
import { Link } from 'react-router-dom'
import { formatINR, type Product, type ResortCategory } from '../config/brands'
import WaitlistModal, { type Selection } from '../components/WaitlistModal'
import { useStorefront } from '../lib/useStorefront'

type Filter = 'all' | ResortCategory
const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'combos', label: 'Combos' },
  { id: 'bikinis', label: 'Bikinis' },
  { id: 'sarongs', label: 'Sarongs' },
]

function ResortCard({
  product,
  index,
  onReserve,
  onSizeChosen,
  sizes,
}: {
  product: Product
  index: number
  sizes: string[]
  onReserve: (s: Selection) => void
  onSizeChosen: (p: Product) => void
}) {
  const [size, setSize] = useState('M')
  return (
    <article data-card className="group flex h-full flex-col animate-fade-up" style={{ animationDelay: `${index * 60}ms` }}>
      <Link to={'/resort/product/' + product.id} aria-label={'View ' + product.name} className="relative block aspect-[3/4] overflow-hidden rounded-2xl bg-[#f1ebe1]">
        <img
          src={product.image}
          alt={product.imageAlt}
          loading={index < 3 ? 'eager' : 'lazy'}
          className="h-full w-full object-cover object-top transition duration-700 ease-out group-hover:scale-[1.03]"
        />
        {product.badge && (
          <span className="absolute left-2 top-2 max-w-[calc(100%-1rem)] whitespace-nowrap rounded-full bg-white/90 px-2 py-0.5 text-[8px] font-medium uppercase tracking-[0.06em] text-[#c4623d] backdrop-blur min-[380px]:text-[8.5px] sm:left-3 sm:top-3 sm:px-3 sm:py-1 sm:text-[10px] sm:tracking-[0.16em]">
            {product.badge}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col px-0.5 pt-2.5 sm:px-1 sm:pt-4">
        {/* Mobile: compact 2-col card — title + price, tap through to the product page */}
        <div className="flex flex-1 flex-col sm:hidden">
          <h3 className="line-clamp-2 min-h-[2.4rem] text-[13.5px] font-normal leading-[1.2rem] text-[#2f3a2f]">
            <Link to={'/resort/product/' + product.id}>{product.name}</Link>
          </h3>
          <div className="mt-1 flex items-center justify-between gap-2">
            <p className="text-sm font-medium text-[#2f3a2f]">{formatINR(product.price)}</p>
            <Link
              to={'/resort/product/' + product.id}
              className="inline-flex min-h-8 items-center rounded-full border border-[#2f3a2f]/20 px-2.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#2f3a2f]"
            >
              View
            </Link>
          </div>
        </div>

        <div className="hidden items-start justify-between gap-3 sm:flex">
          <h3 className="line-clamp-2 min-h-[3.25rem] font-resort text-[1.05rem] font-normal leading-snug text-[#2f3a2f] sm:text-lg">
            <Link to={'/resort/product/' + product.id} className="hover:text-[#c4623d]">
              {product.name}
            </Link>
          </h3>
          <p className="shrink-0 pt-0.5 font-resort text-base text-[#2f3a2f] sm:text-lg">{formatINR(product.price)}</p>
        </div>
        <p className="mt-1 hidden line-clamp-2 min-h-[2.5rem] text-sm font-light leading-relaxed text-[#2f3a2f]/65 sm:block">{product.description}</p>

        <div className="mt-auto hidden pt-4 sm:block">
          <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label={`Size for ${product.name}`}>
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
                className={`h-9 min-w-9 rounded-full border px-2.5 text-xs transition ${
                  size === s
                    ? 'border-[#2f3a2f] bg-[#2f3a2f] text-[#faf7f2]'
                    : 'border-[#2f3a2f]/15 bg-white/60 text-[#2f3a2f] hover:border-[#8fa89b]'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => onReserve({ product, size, fit: 'standard' })}
            className="mt-3 w-full rounded-full bg-[#c4623d] px-5 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-white transition hover:bg-[#a84f2f]"
          >
            {product.category === 'combos' ? 'Reserve Combo' : product.category === 'sarongs' ? 'Reserve Sarong' : 'Reserve Set'}
          </button>
        </div>
      </div>
    </article>
  )
}

export default function ResortStorefront() {
  const { brand, selection, closeModal, handleSizeChosen, handleReserve } = useStorefront('resort', '#faf7f2')
  const [filter, setFilter] = useState<Filter>('all')
  const products = brand.products.filter((p) => filter === 'all' || p.category === filter)
  const base = import.meta.env.BASE_URL

  return (
    <div className="min-h-screen bg-[#faf7f2] font-resort font-light text-[#2f3a2f]">
      {/* Full-bleed sunlit hero */}
      <section className="relative isolate overflow-hidden sm:min-h-[620px] lg:min-h-[700px]">
        <img
          src={`${base}images/resort-5.jpg`}
          alt={brand.heroImageAlt}
          className="absolute inset-x-0 top-0 -z-20 h-[300px] w-full object-cover object-[60%_8%] sm:h-full sm:object-[70%_10%]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent from-40% via-[#faf7f2]/85 via-60% to-[#faf7f2] to-72% sm:bg-gradient-to-r sm:from-[#faf7f2] sm:from-0% sm:via-[#faf7f2]/75 sm:via-32% sm:to-transparent sm:to-62%" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-[#faf7f2] to-transparent" />

        <header className="relative z-10 max-sm:bg-gradient-to-b max-sm:from-[#faf7f2]/75 max-sm:via-[#faf7f2]/35 max-sm:to-transparent max-sm:pb-2">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-8 sm:py-5 lg:px-12">
            <Link to="/resort" className="whitespace-nowrap font-resort text-[15px] font-normal tracking-[0.24em] text-[#2f3a2f] max-sm:-ml-2 max-sm:rounded-full max-sm:bg-[#faf7f2]/80 max-sm:px-2.5 max-sm:py-1 max-sm:backdrop-blur-sm sm:text-xl sm:tracking-[0.32em]">
              {brand.name}
            </Link>
            <nav className="hidden items-center gap-8 text-sm text-[#2f3a2f]/80 md:flex">
              <a href="#collection" className="hover:text-[#c4623d]">Shop the drop</a>
              <a href="#fit" className="hover:text-[#c4623d]">Fit notes</a>
            </nav>
            <a
              href="#collection"
              className="shrink-0 whitespace-nowrap rounded-full border border-[#2f3a2f]/25 bg-white/60 px-3.5 py-1.5 text-xs tracking-wide text-[#2f3a2f] backdrop-blur transition hover:border-[#c4623d] hover:text-[#c4623d] sm:px-4 sm:py-2"
            >
              Join the list
            </a>
          </div>
        </header>

        <div className="relative z-10 mx-auto flex max-w-7xl px-4 pb-5 pt-[196px] sm:px-8 sm:pb-24 sm:pt-20 lg:px-12 lg:pt-28">
          <div className="max-w-xl animate-fade-up">
            <p className="inline-flex rounded-full bg-[#8fa89b]/25 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#2f3a2f] sm:px-3.5 sm:py-1.5 sm:text-[11px] sm:tracking-[0.22em]">
              {brand.eyebrow}
            </p>
            <h1 className="mt-3 font-resort text-[2.5rem] font-light leading-[1.02] tracking-tight text-[#2f3a2f] sm:mt-6 sm:text-6xl lg:text-7xl">
              {brand.heroTitle}
              <br />
              <em className="font-serif italic text-[#c4623d]">{brand.heroAccent}</em>
            </h1>
            <p className="mt-3 max-w-md text-[14px] font-light leading-relaxed text-[#2f3a2f]/80 sm:mt-6 sm:text-base">{brand.heroBody}</p>
            <div className="mt-4 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-3">
              <a
                href="#collection"
                className="rounded-full bg-[#c4623d] px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-white shadow-lg shadow-[#c4623d]/20 transition hover:bg-[#a84f2f] sm:px-7 sm:py-3.5"
              >
                Explore the drop
              </a>
              <span className="rounded-full bg-white/70 px-3.5 py-2.5 text-sm text-[#2f3a2f] backdrop-blur sm:px-4 sm:py-3">{brand.priceRange}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Collection */}
      <section id="collection" className="mx-auto max-w-7xl scroll-mt-4 px-4 pb-14 pt-4 sm:px-8 sm:pb-20 sm:pt-6 lg:px-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#c4623d]">The first drop</p>
            <h2 className="mt-1.5 font-resort text-[1.65rem] font-light sm:mt-2 sm:text-4xl">
              Sun-washed <em className="font-serif italic">resort sets</em>
            </h2>
          </div>
          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0" role="tablist" aria-label="Filter collection">
            {FILTERS.map((f) => {
              const count = f.id === 'all' ? brand.products.length : brand.products.filter((p) => p.category === f.id).length
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === f.id}
                  onClick={() => setFilter(f.id)}
                  className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-sm transition ${
                    filter === f.id
                      ? 'border-[#2f3a2f] bg-[#2f3a2f] text-[#faf7f2]'
                      : 'border-[#2f3a2f]/15 bg-white/70 text-[#2f3a2f]/80 hover:border-[#8fa89b]'
                  }`}
                >
                  {f.label} <span className="opacity-60">({count})</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-x-3 gap-y-7 sm:mt-10 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-3">
          {products.map((p, i) => (
            <ResortCard key={p.id} product={p} index={i} sizes={brand.sizes} onReserve={handleReserve} onSizeChosen={handleSizeChosen} />
          ))}
        </div>
      </section>

      {/* Fit notes */}
      <section id="fit" className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:px-12">
        <div className="grid gap-4 rounded-3xl bg-[#eef1ea] p-6 sm:grid-cols-2 sm:p-8 lg:grid-cols-4">
          {brand.reassurance.map((r, i) => (
            <div key={r} className="flex items-center gap-3 rounded-2xl bg-white/70 px-4 py-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#8fa89b]/30 text-xs text-[#2f3a2f]">
                0{i + 1}
              </span>
              <p className="text-sm text-[#2f3a2f]">{r}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#2f3a2f]/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-2 px-5 py-10 text-center text-xs text-[#2f3a2f]/60 sm:px-8">
          <p className="font-resort text-base tracking-[0.32em] text-[#2f3a2f]">{brand.name}</p>
          <p>{brand.tagline}</p>
          <p>Preview collection for our first drop. Prices in INR. No payment is collected on this page.</p>
        </div>
      </footer>

      {selection && <WaitlistModal brand={brand} selection={selection} onClose={closeModal} />}
    </div>
  )
}

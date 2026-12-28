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
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#c4623d] backdrop-blur">
            {product.badge}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col px-1 pt-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="line-clamp-2 min-h-[3.25rem] font-resort text-[1.05rem] font-normal leading-snug text-[#2f3a2f] sm:text-lg">
            <Link to={'/resort/product/' + product.id} className="hover:text-[#c4623d]">
              {product.name}
            </Link>
          </h3>
          <p className="shrink-0 pt-0.5 font-resort text-base text-[#2f3a2f] sm:text-lg">{formatINR(product.price)}</p>
        </div>
        <p className="mt-1 line-clamp-2 min-h-[2.5rem] text-sm font-light leading-relaxed text-[#2f3a2f]/65">{product.description}</p>

        <div className="mt-auto pt-4">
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
          className="absolute inset-x-0 top-0 -z-20 h-[420px] w-full object-cover object-[60%_8%] sm:h-full sm:object-[70%_10%]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent from-40% via-[#faf7f2]/85 via-60% to-[#faf7f2] to-72% sm:bg-gradient-to-r sm:from-[#faf7f2] sm:from-0% sm:via-[#faf7f2]/75 sm:via-32% sm:to-transparent sm:to-62%" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-[#faf7f2] to-transparent" />

        <header className="relative z-10">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
            <Link to="/resort" className="font-resort text-lg font-normal tracking-[0.32em] text-[#2f3a2f] sm:text-xl">
              {brand.name}
            </Link>
            <nav className="hidden items-center gap-8 text-sm text-[#2f3a2f]/80 md:flex">
              <a href="#collection" className="hover:text-[#c4623d]">Shop the drop</a>
              <a href="#fit" className="hover:text-[#c4623d]">Fit notes</a>
            </nav>
            <a
              href="#collection"
              className="rounded-full border border-[#2f3a2f]/25 bg-white/50 px-4 py-2 text-xs tracking-wide text-[#2f3a2f] backdrop-blur transition hover:border-[#c4623d] hover:text-[#c4623d]"
            >
              Join the list
            </a>
          </div>
        </header>

        <div className="relative z-10 mx-auto flex max-w-7xl px-5 pb-12 pt-[300px] sm:px-8 sm:pb-24 sm:pt-20 lg:px-12 lg:pt-28">
          <div className="max-w-xl animate-fade-up">
            <p className="inline-flex rounded-full bg-[#8fa89b]/25 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[#2f3a2f]">
              {brand.eyebrow}
            </p>
            <h1 className="mt-6 font-resort text-5xl font-light leading-[1.02] tracking-tight text-[#2f3a2f] sm:text-6xl lg:text-7xl">
              {brand.heroTitle}
              <br />
              <em className="font-serif italic text-[#c4623d]">{brand.heroAccent}</em>
            </h1>
            <p className="mt-6 max-w-md text-base font-light leading-relaxed text-[#2f3a2f]/80">{brand.heroBody}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#collection"
                className="rounded-full bg-[#c4623d] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-white shadow-lg shadow-[#c4623d]/20 transition hover:bg-[#a84f2f]"
              >
                Explore the drop
              </a>
              <span className="rounded-full bg-white/70 px-4 py-3 text-sm text-[#2f3a2f] backdrop-blur">{brand.priceRange}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Collection */}
      <section id="collection" className="mx-auto max-w-7xl scroll-mt-6 px-5 pb-20 pt-6 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#c4623d]">The first drop</p>
            <h2 className="mt-2 font-resort text-3xl font-light sm:text-4xl">
              Sun-washed <em className="font-serif italic">resort sets</em>
            </h2>
          </div>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter collection">
            {FILTERS.map((f) => {
              const count = f.id === 'all' ? brand.products.length : brand.products.filter((p) => p.category === f.id).length
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === f.id}
                  onClick={() => setFilter(f.id)}
                  className={`rounded-full border px-4 py-2 text-sm transition ${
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

        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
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

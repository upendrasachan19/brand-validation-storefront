import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { brands, formatINR, type LineId, type Product } from '../config/brands'
import ProductCard from '../components/ProductCard'
import WaitlistModal, { type Selection } from '../components/WaitlistModal'
import { track } from '../lib/analytics'

export default function Storefront({ line }: { line: LineId }) {
  const brand = brands[line]
  const isAtelier = line === 'atelier'
  const [selection, setSelection] = useState<Selection | null>(null)
  const viewed = useRef(false)
  const sizedOnce = useRef(new Set<string>())

  useEffect(() => {
    document.title = `${brand.name} — ${brand.tagline}`
    document.body.style.backgroundColor = isAtelier ? '#f8f5f0' : '#faf7f2'
    if (!viewed.current) {
      viewed.current = true
      const prices = brand.products.map((p) => p.price)
      track('ViewContent', {
        content_name: `${brand.name} collection`,
        content_category: line,
        content_ids: brand.products.map((p) => p.id),
        value: Math.min(...prices),
      })
    }
    return () => {
      document.body.style.backgroundColor = ''
    }
  }, [brand, line, isAtelier])

  function handleSizeChosen(product: Product) {
    // Size selection is treated as purchase intent (AddToCart); fire once per product.
    if (sizedOnce.current.has(product.id)) return
    sizedOnce.current.add(product.id)
    track('AddToCart', {
      content_name: product.name,
      content_category: line,
      content_ids: [product.id],
      value: product.price,
    })
  }

  function handleReserve(sel: Selection) {
    if (!sizedOnce.current.has(sel.product.id)) {
      sizedOnce.current.add(sel.product.id)
      track('AddToCart', {
        content_name: sel.product.name,
        content_category: line,
        content_ids: [sel.product.id],
        value: sel.product.price,
        size: sel.size,
        fit: sel.fit,
      })
    }
    track('InitiateCheckout', {
      content_name: sel.product.name,
      content_category: line,
      content_ids: [sel.product.id],
      value: sel.product.price,
      size: sel.fit === 'custom' ? 'Custom-fit measurements' : sel.size,
      fit: sel.fit,
    })
    setSelection(sel)
  }

  const hero = brand.products.find((p) => p.hero) ?? brand.products[0]

  return (
    <div className={`min-h-screen font-sans ${isAtelier ? 'bg-alabaster text-espresso' : 'bg-sand text-olive'}`}>
      {/* Announcement */}
      <div className={`px-4 py-2 text-center text-[11px] uppercase tracking-[0.22em] ${isAtelier ? 'bg-espresso text-gold-light' : 'bg-olive text-sand'}`}>
        {isAtelier ? 'Private first drop · Made to measure · Pan-India & worldwide shipping' : 'First drop opening soon · Early access list now open'}
      </div>

      {/* Header */}
      <header className={`sticky top-0 z-30 border-b backdrop-blur ${isAtelier ? 'border-espresso/10 bg-alabaster/85' : 'border-olive/10 bg-sand/85'}`}>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <Link to={`/${line}`} className={`font-serif tracking-[0.18em] ${isAtelier ? 'text-xl sm:text-2xl' : 'text-xl sm:text-2xl'}`}>
            {brand.name}
          </Link>
          <a
            href="#collection"
            className={`hidden text-[11px] uppercase tracking-[0.22em] sm:inline ${isAtelier ? 'hover:text-gold' : 'hover:text-terracotta'}`}
          >
            The Collection
          </a>
          <a
            href="#collection"
            className={`px-4 py-2 text-[10px] uppercase tracking-[0.22em] transition ${isAtelier ? 'border border-gold text-espresso hover:bg-gold hover:text-white' : 'border border-terracotta text-terracotta hover:bg-terracotta hover:text-white'}`}
          >
            {isAtelier ? 'Request Access' : 'Join the List'}
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-14 pt-10 sm:px-8 md:grid-cols-2 md:gap-14 md:pb-20 md:pt-16">
        <div className="animate-fade-up">
          <p className={`eyebrow ${isAtelier ? 'text-gold' : 'text-terracotta'}`}>{brand.eyebrow}</p>
          <h1 className="mt-5 font-serif text-[2.75rem] leading-[1.02] sm:text-6xl md:text-[4.25rem]">
            {brand.heroTitle}{' '}
            <em className={`italic ${isAtelier ? 'text-gold' : 'text-terracotta'}`}>{brand.heroAccent}</em>
          </h1>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed opacity-75">{brand.heroBody}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#collection"
              className={`px-7 py-3.5 text-[11px] uppercase tracking-[0.24em] transition ${isAtelier ? 'bg-espresso text-alabaster hover:bg-gold' : 'bg-terracotta text-white hover:bg-terracotta-dark'}`}
            >
              Explore the drop
            </a>
            <span className="font-serif text-lg italic opacity-70">{brand.priceRange}</span>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-xs opacity-70">
            {brand.reassurance.map((r) => (
              <li key={r} className="flex items-center gap-2">
                <span className={`h-1 w-1 rounded-full ${isAtelier ? 'bg-gold' : 'bg-terracotta'}`} />
                {r}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative animate-fade-up" style={{ animationDelay: '120ms' }}>
          <div className={`absolute -inset-3 -z-0 hidden border md:block ${isAtelier ? 'border-gold/40 translate-x-5 translate-y-5' : 'border-terracotta/30 -translate-x-4 translate-y-4'}`} />
          <img
            src={brand.heroImage}
            alt={brand.heroImageAlt}
            className="relative aspect-[4/5] w-full object-cover shadow-xl"
          />
          <div className={`absolute bottom-4 left-4 right-4 flex items-center justify-between px-4 py-3 backdrop-blur ${isAtelier ? 'bg-alabaster/90' : 'bg-sand/90'}`}>
            <div>
              <p className={`text-[10px] uppercase tracking-[0.2em] ${isAtelier ? 'text-gold' : 'text-terracotta'}`}>{hero.badge ?? 'Featured'}</p>
              <p className="font-serif text-lg leading-tight">{hero.name}</p>
            </div>
            <p className="font-serif text-lg">{formatINR(hero.price)}</p>
          </div>
        </div>
      </section>

      {/* Collection */}
      <section id="collection" className="mx-auto max-w-6xl scroll-mt-20 px-5 pb-20 sm:px-8">
        <div className={`flex flex-col gap-3 border-t pt-10 sm:flex-row sm:items-end sm:justify-between ${isAtelier ? 'border-espresso/10' : 'border-olive/10'}`}>
          <div>
            <p className={`eyebrow ${isAtelier ? 'text-gold' : 'text-terracotta'}`}>The First Drop</p>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl">{isAtelier ? 'Six couture pieces' : 'Six resort pieces'}</h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed opacity-70">
            {isAtelier
              ? 'Choose a standard size or custom-fit measurements on each piece, then reserve your place on the private list.'
              : 'Pick your size and reserve your set. We’ll message you on WhatsApp when the first batch opens.'}
          </p>
        </div>

        <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {brand.products.map((p, i) => (
            <ProductCard key={p.id} brand={brand} product={p} index={i} onReserve={handleReserve} onSizeChosen={handleSizeChosen} />
          ))}
        </div>
      </section>

      {/* Promise strip */}
      <section className={`${isAtelier ? 'bg-espresso text-alabaster' : 'bg-olive text-sand'}`}>
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:grid-cols-3 sm:px-8">
          {(isAtelier
            ? [
                ['Made to your measure', 'Standard sizes XS–XXL or fully custom-fit measurements, confirmed on a complimentary WhatsApp fit check.'],
                ['Handcrafted finishing', 'Mirror work, boning and fine stitching finished by hand, with 1.5-inch inner alteration margins.'],
                ['10–14 day dispatch', 'Each piece is made after your order is confirmed and dispatched in 10–14 days.'],
              ]
            : [
                ['Designed, not basic', 'Crochet, scalloped lace and sheer wraps styled as complete resort looks.'],
                ['Easy adjustable fit', 'Fully lined, with removable pads and adjustable tie-ups across XS–XL.'],
                ['Small first batch', 'Join the list to hear first when the opening batch is ready.'],
              ]
          ).map(([t, b]) => (
            <div key={t}>
              <h3 className="font-serif text-2xl">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed opacity-70">{b}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-5 py-10 text-center text-xs opacity-60 sm:px-8">
        <p className="font-serif text-lg tracking-[0.18em] opacity-100">{brand.name}</p>
        <p>{brand.tagline}</p>
        <p>Preview collection for our first drop. Prices in INR. No payment is collected on this page.</p>
      </footer>

      {selection && <WaitlistModal brand={brand} selection={selection} onClose={() => setSelection(null)} />}
    </div>
  )
}

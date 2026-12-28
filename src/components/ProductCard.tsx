import { useState } from 'react'
import type { BrandConfig, Product } from '../config/brands'
import { formatINR } from '../config/brands'
import type { Selection } from './WaitlistModal'

interface Props {
  brand: BrandConfig
  product: Product
  index: number
  onReserve: (selection: Selection) => void
  onSizeChosen: (product: Product) => void
}

export default function ProductCard({ brand, product, index, onReserve, onSizeChosen }: Props) {
  const isAtelier = brand.line === 'atelier'
  const [size, setSize] = useState<string>(brand.sizes.includes('M') ? 'M' : brand.sizes[0])
  const [fit, setFit] = useState<'standard' | 'custom'>('standard')

  const activeChip = isAtelier ? 'border-espresso bg-espresso text-alabaster' : 'border-olive bg-olive text-sand'
  const idleChip = isAtelier
    ? 'border-espresso/20 text-espresso hover:border-gold'
    : 'border-olive/20 text-olive hover:border-terracotta'
  const cta = isAtelier
    ? 'bg-espresso text-alabaster hover:bg-gold'
    : 'bg-olive text-sand hover:bg-terracotta'
  const badge = isAtelier ? 'bg-gold text-white' : 'bg-terracotta text-white'

  function chooseSize(s: string) {
    setSize(s)
    onSizeChosen(product)
  }

  return (
    <article className="group flex flex-col animate-fade-up" style={{ animationDelay: `${index * 60}ms` }}>
      <div className={`relative aspect-[3/4] overflow-hidden ${isAtelier ? 'bg-[#efe9e0]' : 'bg-sand-deep'}`}>
        <img
          src={product.image}
          alt={product.imageAlt}
          loading={index < 2 ? 'eager' : 'lazy'}
          className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
        />
        {product.badge && (
          <span className={`absolute left-3 top-3 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] ${badge}`}>
            {product.badge}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-serif text-xl leading-snug sm:text-[1.35rem]">{product.name}</h3>
          <p className="shrink-0 pt-0.5 font-serif text-xl">{formatINR(product.price)}</p>
        </div>
        <p className="mt-1.5 text-sm leading-relaxed opacity-65">{product.description}</p>

        <div className="mt-4">
          {isAtelier && (
            <div className="mb-3 inline-flex border border-espresso/15 p-0.5 text-[11px] uppercase tracking-[0.16em]" role="tablist" aria-label="Fit type">
              {(['standard', 'custom'] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={fit === f}
                  onClick={() => setFit(f)}
                  className={`px-3 py-1.5 transition ${fit === f ? 'bg-espresso text-alabaster' : 'text-espresso/70 hover:text-gold'}`}
                >
                  {f === 'standard' ? 'Standard size' : 'Custom-fit'}
                </button>
              ))}
            </div>
          )}

          {fit === 'standard' ? (
            <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label={`Size for ${product.name}`}>
              {brand.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  role="radio"
                  aria-checked={size === s}
                  onClick={() => chooseSize(s)}
                  className={`min-w-10 border px-2.5 py-1.5 text-xs transition ${size === s ? activeChip : idleChip}`}
                >
                  {s}
                </button>
              ))}
            </div>
          ) : (
            <p className="border border-gold/40 bg-gold/5 px-3 py-2 text-xs leading-relaxed text-espresso/80">
              Made to your exact measurements. Share them after reserving, or book the complimentary WhatsApp fit check.
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={() => onReserve({ product, size: fit === 'custom' ? 'Custom' : size, fit })}
          className={`mt-5 w-full px-5 py-3.5 text-[11px] uppercase tracking-[0.24em] transition ${cta}`}
        >
          {isAtelier ? brand.ctaLabel : product.hero ? 'Reserve Combo' : brand.ctaLabel}
        </button>
      </div>
    </article>
  )
}

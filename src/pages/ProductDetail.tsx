import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  CUSTOM_FIT_FIELDS,
  MODEL_SIZE_LABEL,
  MODEL_STATS,
  SIZE_CHARTS,
  brands,
  formatINR,
  type LineId,
  type ModelSize,
} from '../config/brands'
import WaitlistModal, { type Selection } from '../components/WaitlistModal'
import { track } from '../lib/analytics'

const MODEL_SIZES: ModelSize[] = ['S', 'M', 'L']

/** Map a purchasable size (XS…XXL) to the model-size group shown in the switcher. */
function modelGroup(size: string): ModelSize {
  if (size === 'XS' || size === 'S') return 'S'
  if (size === 'M') return 'M'
  return 'L'
}

export default function ProductDetail({ line }: { line: LineId }) {
  const { id } = useParams()
  const brand = brands[line]
  const isAtelier = line === 'atelier'
  const index = brand.products.findIndex((p) => p.id === id)
  const product = brand.products[index]

  const shots = product?.sizeImages ?? {}
  const available = MODEL_SIZES.filter((m) => shots[m])
  const initialModel: ModelSize = product?.shotSize ?? available[0] ?? 'M'

  const [model, setModel] = useState<ModelSize>(initialModel)
  const [size, setSize] = useState(initialModel === 'L' ? 'L' : initialModel)
  const [fit, setFit] = useState<'standard' | 'custom'>('standard')
  const [selection, setSelection] = useState<Selection | null>(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    if (!product) return
    document.title = product.name + ' — ' + brand.name
    document.body.style.backgroundColor = isAtelier ? '#f6f2eb' : '#faf7f2'
    track('ViewContent', {
      content_name: product.name,
      content_category: line,
      content_ids: [product.id],
      value: product.price,
    })
    return () => {
      document.body.style.backgroundColor = ''
    }
  }, [product, brand.name, isAtelier, line])

  if (!product) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#faf7f2] px-6 text-center text-[#2f3a2f]">
        <h1 className="font-serif text-4xl">This piece isn’t in the drop</h1>
        <Link to={'/' + line} className="underline">
          Back to {brand.name}
        </Link>
      </div>
    )
  }

  // Show the selected size model's shot when it exists; otherwise keep the approved shot and say which model it shows.
  const shownModel: ModelSize | undefined = shots[model] ? model : product.shotSize
  const shownSrc = shots[model] ?? product.image
  const missingSelected = !shots[model]
  const chart = SIZE_CHARTS[line]

  function chooseModel(m: ModelSize) {
    setModel(m)
    if (fit === 'standard') setSize(m === 'L' ? 'L' : m)
  }

  function reserve() {
    track('InitiateCheckout', {
      content_name: product.name,
      content_category: line,
      content_ids: [product.id],
      value: product.price,
      size: fit === 'custom' ? 'Custom-fit measurements' : size,
      fit,
    })
    setSelection({ product, size: fit === 'custom' ? 'Custom' : size, fit })
  }

  const cta = isAtelier
    ? brand.ctaLabel
    : product.category === 'combos'
      ? 'Reserve Combo'
      : product.category === 'sarongs'
        ? 'Reserve Sarong'
        : 'Reserve Set'

  const theme = isAtelier
    ? {
        page: 'bg-[#f6f2eb] text-[#1c1917]',
        display: 'font-serif',
        accent: 'text-[#a88952]',
        frame: 'rounded-none bg-[#eae0d2]',
        badge: 'rounded-none bg-[#14110f] text-[#c9b48c]',
        pill: 'rounded-none',
        pillOn: 'border-[#14110f] bg-[#14110f] text-[#f6f2eb]',
        pillOff: 'border-[#1c1917]/20 text-[#1c1917] hover:border-[#a88952]',
        cta: 'rounded-none border border-[#14110f] bg-[#14110f] text-[#f6f2eb] hover:border-[#a88952] hover:bg-[#a88952] tracking-[0.3em]',
        rule: 'border-[#a88952]/40',
        header: 'border-[#a88952]/30 bg-[#14110f] text-[#f6f2eb]',
      }
    : {
        page: 'bg-[#faf7f2] text-[#2f3a2f]',
        display: 'font-resort',
        accent: 'text-[#c4623d]',
        frame: 'rounded-2xl bg-[#f2ece4]',
        badge: 'rounded-full bg-white/90 text-[#c4623d]',
        pill: 'rounded-full',
        pillOn: 'border-[#2f3a2f] bg-[#2f3a2f] text-[#faf7f2]',
        pillOff: 'border-[#2f3a2f]/20 text-[#2f3a2f] hover:border-[#8fa89b]',
        cta: 'rounded-full bg-[#c4623d] text-white hover:bg-[#a84f2f] tracking-[0.2em]',
        rule: 'border-[#2f3a2f]/10',
        header: 'border-[#2f3a2f]/10 bg-[#faf7f2]/90 text-[#2f3a2f]',
      }

  const others = brand.products.filter((p) => p.id !== product.id).slice(0, 3)

  return (
    <div className={'min-h-screen font-sans font-light ' + theme.page}>
      <header className={'sticky top-0 z-30 border-b backdrop-blur ' + theme.header}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
          <Link to={'/' + line} className={theme.display + ' text-lg tracking-[0.28em]'}>
            {brand.name}
          </Link>
          <Link to={'/' + line + '#collection'} className="text-xs uppercase tracking-[0.2em] opacity-75 hover:opacity-100">
            ← Back to collection
          </Link>
        </div>
      </header>

      <main className="mx-auto grid max-w-7xl gap-10 px-5 py-8 sm:px-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-16 lg:px-12 lg:py-14">
        {/* Gallery */}
        <section aria-label="Product images">
          <div className={'relative mx-auto aspect-[3/4] w-full max-w-[620px] overflow-hidden ' + theme.frame}>
            <img
              key={shownSrc}
              src={shownSrc}
              alt={product.imageAlt + (shownModel ? ', ' + MODEL_SIZE_LABEL[shownModel] + ' model' : '')}
              className="h-full w-full animate-fade-in object-cover object-top"
              data-pdp-image
            />
            {shownModel && (
              <span
                data-size-badge
                className={'absolute left-3 top-3 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] backdrop-blur ' + theme.badge}
              >
                Shown on {MODEL_SIZE_LABEL[shownModel]} model
              </span>
            )}
          </div>

          {available.length > 1 && (
            <div className="mx-auto mt-3 flex max-w-[620px] gap-3">
              {available.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => chooseModel(m)}
                  aria-label={'Show ' + MODEL_SIZE_LABEL[m] + ' model'}
                  className={'aspect-[3/4] w-16 overflow-hidden border-2 transition sm:w-20 ' + (shownModel === m ? (isAtelier ? 'border-[#a88952]' : 'border-[#c4623d]') : 'border-transparent opacity-70 hover:opacity-100')}
                >
                  <img src={shots[m]} alt="" className="h-full w-full object-cover object-top" />
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Details */}
        <section>
          <p className={'text-[11px] uppercase tracking-[0.26em] ' + theme.accent}>
            {isAtelier ? 'Atelier · Nº ' + String(index + 1).padStart(2, '0') : brand.eyebrow}
          </p>
          <h1 className={'mt-3 ' + theme.display + ' text-4xl font-normal leading-[1.08] sm:text-5xl'}>{product.name}</h1>
          <p className={'mt-3 ' + theme.display + ' text-2xl'}>{formatINR(product.price)}</p>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed opacity-75">{product.description}</p>

          {/* Size model switcher */}
          <div className={'mt-8 border-t pt-6 ' + theme.rule}>
            <p className="text-[11px] uppercase tracking-[0.22em] opacity-70">See it on</p>
            <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Size model">
              {MODEL_SIZES.map((m) => (
                <button
                  key={m}
                  type="button"
                  role="radio"
                  aria-checked={model === m}
                  data-model-switch={m}
                  onClick={() => chooseModel(m)}
                  className={'h-10 border px-5 text-xs uppercase tracking-[0.14em] transition ' + theme.pill + ' ' + (model === m ? theme.pillOn : theme.pillOff)}
                >
                  {MODEL_SIZE_LABEL[m]}
                </button>
              ))}
            </div>
            <p className="mt-3 text-sm" data-model-stats>
              {shownModel ? MODEL_STATS[shownModel] : 'Studio size-model shots for this piece are coming soon.'}
            </p>
            {missingSelected && shownModel && (
              <p className="mt-1 text-xs opacity-60" data-missing-note>
                The {MODEL_SIZE_LABEL[model]} model shot for this piece is coming soon. Currently showing our {MODEL_SIZE_LABEL[shownModel]} model.
              </p>
            )}
          </div>

          {/* Size / fit selection */}
          <div className={'mt-8 border-t pt-6 ' + theme.rule}>
            {isAtelier && (
              <div className="mb-4 grid grid-cols-2 border border-[#1c1917]/15" role="tablist" aria-label="Fit type">
                {(['standard', 'custom'] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    role="tab"
                    aria-selected={fit === f}
                    onClick={() => setFit(f)}
                    className={'px-2 py-2.5 text-[10px] uppercase tracking-[0.2em] transition ' + (fit === f ? 'bg-[#14110f] text-[#f6f2eb]' : 'text-[#1c1917]/65 hover:text-[#a88952]')}
                  >
                    {f === 'standard' ? 'Standard size' : 'Custom-fit atelier'}
                  </button>
                ))}
              </div>
            )}
            {fit === 'standard' ? (
              <>
                <p className="text-[11px] uppercase tracking-[0.22em] opacity-70">Select your size</p>
                <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Your size">
                  {brand.sizes.map((s) => (
                    <button
                      key={s}
                      type="button"
                      role="radio"
                      aria-checked={size === s}
                      onClick={() => {
                        setSize(s)
                        setModel(modelGroup(s))
                      }}
                      className={'h-10 min-w-11 border px-3 text-xs transition ' + theme.pill + ' ' + (size === s ? theme.pillOn : theme.pillOff)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <p className="border-l-2 border-[#a88952] pl-3 text-sm leading-snug opacity-80">
                Cut to your measurements. Share them in the next step or on a complimentary WhatsApp fit check.
              </p>
            )}

            <button
              type="button"
              onClick={reserve}
              data-pdp-cta
              className={'mt-6 w-full px-6 py-4 text-[11px] font-medium uppercase transition ' + theme.cta}
            >
              {cta}
            </button>
            <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs opacity-65">
              {brand.reassurance.map((r) => (
                <li key={r}>· {r}</li>
              ))}
            </ul>
          </div>

          {/* Fabric / lining / construction */}
          {product.details && (
            <div className={'mt-8 border-t pt-6 ' + theme.rule}>
              <h2 className={theme.display + ' text-2xl'}>Fabric & construction</h2>
              <dl className="mt-4 grid gap-3 text-sm">
                <div className="grid grid-cols-[110px_1fr] gap-3">
                  <dt className="uppercase tracking-[0.16em] text-xs opacity-60 pt-0.5">Fabric</dt>
                  <dd>{product.details.fabric}</dd>
                </div>
                <div className="grid grid-cols-[110px_1fr] gap-3">
                  <dt className="uppercase tracking-[0.16em] text-xs opacity-60 pt-0.5">Lining</dt>
                  <dd>{product.details.lining}</dd>
                </div>
                <div className="grid grid-cols-[110px_1fr] gap-3">
                  <dt className="uppercase tracking-[0.16em] text-xs opacity-60 pt-0.5">Construction</dt>
                  <dd>
                    <ul className="list-disc space-y-1 pl-4">
                      {product.details.construction.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
                <div className="grid grid-cols-[110px_1fr] gap-3">
                  <dt className="uppercase tracking-[0.16em] text-xs opacity-60 pt-0.5">Care</dt>
                  <dd>{product.details.care}</dd>
                </div>
              </dl>
            </div>
          )}

          {/* Size chart */}
          <div className={'mt-8 border-t pt-6 ' + theme.rule}>
            <h2 className={theme.display + ' text-2xl'}>Size chart</h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[420px] border-collapse text-left text-sm">
                <thead>
                  <tr className={'border-b ' + theme.rule}>
                    <th className="py-2 pr-3 text-xs font-medium uppercase tracking-[0.14em] opacity-60">Size</th>
                    {chart.columns.map((c) => (
                      <th key={c} className="py-2 pr-3 text-xs font-medium uppercase tracking-[0.14em]">
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {chart.rows.map((r) => (
                    <tr key={r.label} className={'border-b ' + theme.rule}>
                      <td className="py-2 pr-3 text-xs uppercase tracking-[0.12em] opacity-70">{r.label}</td>
                      {r.values.map((v, i) => (
                        <td key={i} className="py-2 pr-3">
                          {v}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs opacity-60">{chart.note}</p>
          </div>

          {/* Custom-fit measurements (Atelier) */}
          {isAtelier && (
            <div className={'mt-8 border-t pt-6 ' + theme.rule} data-custom-fit>
              <h2 className={theme.display + ' text-2xl'}>Custom-fit measurements</h2>
              <p className="mt-2 text-sm opacity-75">
                Prefer made-to-measure? Choose “Custom-fit atelier” and share these measurements (in inches). Our stylist confirms
                them on a complimentary WhatsApp fit check before cutting.
              </p>
              <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                {CUSTOM_FIT_FIELDS.map(([label, how]) => (
                  <div key={label} className="border border-[#a88952]/35 px-3 py-2.5">
                    <dt className="text-xs uppercase tracking-[0.16em] text-[#a88952]">{label}</dt>
                    <dd className="mt-1 text-xs opacity-75">{how}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </section>
      </main>

      {/* More from the line */}
      <section className={'border-t ' + theme.rule}>
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-12">
          <h2 className={theme.display + ' text-3xl'}>More from {brand.name}</h2>
          <div className="mt-6 grid grid-cols-2 gap-5 md:grid-cols-3">
            {others.map((p) => (
              <Link key={p.id} to={'/' + line + '/product/' + p.id} className="group block">
                <div className={'aspect-[3/4] overflow-hidden ' + theme.frame}>
                  <img src={p.image} alt={p.imageAlt} loading="lazy" className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.03]" />
                </div>
                <p className={'mt-3 ' + theme.display + ' text-lg leading-snug'}>{p.name}</p>
                <p className="text-sm opacity-70">{formatINR(p.price)}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {selection && <WaitlistModal brand={brand} selection={selection} onClose={() => setSelection(null)} />}
    </div>
  )
}

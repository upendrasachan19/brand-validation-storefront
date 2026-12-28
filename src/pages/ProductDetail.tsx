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
    ? fit === 'custom'
      ? 'Reserve Custom Fit'
      : brand.ctaLabel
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
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-8 sm:py-4 lg:px-12">
          <Link
            to={'/' + line}
            className={theme.display + ' whitespace-nowrap text-[15px] tracking-[0.16em] min-[380px]:tracking-[0.2em] sm:text-lg sm:tracking-[0.28em]'}
          >
            {brand.name}
          </Link>
          <Link
            to={'/' + line + '#collection'}
            aria-label="Back to collection"
            className="inline-flex min-h-9 shrink-0 items-center gap-1.5 whitespace-nowrap text-[11px] uppercase tracking-[0.16em] opacity-75 hover:opacity-100 sm:text-xs sm:tracking-[0.2em]"
          >
            <span aria-hidden="true">←</span>
            <span className="sm:hidden">Collection</span>
            <span className="hidden sm:inline">Back to collection</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto grid max-w-7xl gap-5 px-4 pb-28 pt-0 sm:gap-10 sm:px-8 sm:py-8 md:pb-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-16 lg:px-12 lg:py-14">
        {/* Gallery */}
        <section aria-label="Product images" className="min-w-0">
          <div
            className={
              'relative -mx-4 aspect-[3/4] overflow-hidden sm:mx-auto sm:w-full sm:max-w-[620px] ' +
              (isAtelier ? 'sm:rounded-none bg-[#eae0d2]' : 'sm:rounded-2xl bg-[#f2ece4]')
            }
          >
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

          {/* Mobile: size-model pills directly under the full-bleed image */}
          <div className="mt-3 sm:hidden" data-mobile-model-switcher>
            <div className="flex items-center gap-2">
              <span className="shrink-0 text-[10px] uppercase tracking-[0.2em] opacity-60">See it on</span>
              <div className="grid flex-1 grid-cols-3 gap-1.5" role="radiogroup" aria-label="Size model">
                {MODEL_SIZES.map((m) => (
                  <button
                    key={m}
                    type="button"
                    role="radio"
                    aria-checked={model === m}
                    onClick={() => chooseModel(m)}
                    className={
                      'min-h-11 whitespace-nowrap border px-1 text-[11px] uppercase tracking-[0.1em] transition ' +
                      theme.pill +
                      ' ' +
                      (model === m ? theme.pillOn : theme.pillOff)
                    }
                  >
                    {MODEL_SIZE_LABEL[m]}
                  </button>
                ))}
              </div>
            </div>
            <p className="mt-2 text-xs opacity-75">
              {shownModel ? MODEL_STATS[shownModel] : 'Studio size-model shots for this piece are coming soon.'}
            </p>
            {missingSelected && shownModel && (
              <p className="mt-1 text-[11px] opacity-60">
                The {MODEL_SIZE_LABEL[model]} model shot for this piece is coming soon. Currently showing our {MODEL_SIZE_LABEL[shownModel]} model.
              </p>
            )}
          </div>

          {available.length > 1 && (
            <div className="mx-auto mt-3 hidden max-w-[620px] gap-3 sm:flex">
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
        <section className="min-w-0">
          <p className={'text-[11px] uppercase tracking-[0.26em] ' + theme.accent}>
            {isAtelier ? 'Atelier · Nº ' + String(index + 1).padStart(2, '0') : brand.eyebrow}
          </p>
          <h1 className={'mt-2 ' + theme.display + ' text-[1.9rem] font-normal leading-[1.1] sm:mt-3 sm:text-5xl'}>{product.name}</h1>
          <p className={'mt-2 ' + theme.display + ' text-2xl'}>{formatINR(product.price)}</p>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed opacity-75 sm:mt-4">{product.description}</p>

          {/* Size model switcher (desktop; mobile shows it under the image) */}
          <div className={'mt-8 hidden border-t pt-6 sm:block ' + theme.rule}>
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
          <div className={'mt-5 border-t pt-5 sm:mt-8 sm:pt-6 ' + theme.rule}>
            {isAtelier && (
              <div className="mb-4 grid grid-cols-2 border border-[#1c1917]/15" role="tablist" aria-label="Fit type">
                {(['standard', 'custom'] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    role="tab"
                    aria-selected={fit === f}
                    onClick={() => setFit(f)}
                    className={'min-h-11 px-2 py-2.5 text-[10px] uppercase tracking-[0.2em] transition ' + (fit === f ? 'bg-[#14110f] text-[#f6f2eb]' : 'text-[#1c1917]/65 hover:text-[#a88952]')}
                  >
                    {f === 'standard' ? 'Standard size' : 'Custom-fit atelier'}
                  </button>
                ))}
              </div>
            )}
            {fit === 'standard' ? (
              <>
                <p className="text-[11px] uppercase tracking-[0.22em] opacity-70">Select your size</p>
                <div className="mt-3 grid grid-cols-6 gap-2 sm:flex sm:flex-wrap" role="radiogroup" aria-label="Your size">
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
                      className={'min-h-11 min-w-11 border px-2 text-sm transition sm:px-3 sm:text-xs ' + theme.pill + ' ' + (size === s ? theme.pillOn : theme.pillOff)}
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
              className={'mt-6 hidden w-full px-6 py-4 text-[11px] font-medium uppercase transition md:block ' + theme.cta}
            >
              {cta}
            </button>
            <button
              type="button"
              onClick={reserve}
              className={'mt-6 min-h-12 w-full px-6 py-4 text-[11px] font-medium uppercase transition md:hidden ' + theme.cta}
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
            <details className={'group mt-6 border-t sm:mt-8 ' + theme.rule} open>
              <summary className={theme.display + ' flex min-h-12 cursor-pointer list-none items-center justify-between py-3 text-2xl [&::-webkit-details-marker]:hidden'}>
                Fabric & construction
                <span aria-hidden="true" className="text-xl opacity-50 transition group-open:rotate-45">+</span>
              </summary>
              <dl className="grid gap-3 pb-5 text-sm">
                <div className="grid gap-1 sm:grid-cols-[110px_1fr] sm:gap-3">
                  <dt className="uppercase tracking-[0.16em] text-xs opacity-60 pt-0.5">Fabric</dt>
                  <dd className="min-w-0">{product.details.fabric}</dd>
                </div>
                <div className="grid gap-1 sm:grid-cols-[110px_1fr] sm:gap-3">
                  <dt className="uppercase tracking-[0.16em] text-xs opacity-60 pt-0.5">Lining</dt>
                  <dd className="min-w-0">{product.details.lining}</dd>
                </div>
                <div className="grid gap-1 sm:grid-cols-[110px_1fr] sm:gap-3">
                  <dt className="uppercase tracking-[0.16em] text-xs opacity-60 pt-0.5">Construction</dt>
                  <dd>
                    <ul className="list-inside list-disc space-y-1 marker:opacity-60">
                      {product.details.construction.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
                <div className="grid gap-1 sm:grid-cols-[110px_1fr] sm:gap-3">
                  <dt className="uppercase tracking-[0.16em] text-xs opacity-60 pt-0.5">Care</dt>
                  <dd className="min-w-0">{product.details.care}</dd>
                </div>
              </dl>
            </details>
          )}

          {/* Size chart */}
          <details className={'group border-t ' + theme.rule} open>
            <summary className={theme.display + ' flex min-h-12 cursor-pointer list-none items-center justify-between py-3 text-2xl [&::-webkit-details-marker]:hidden'}>
              Size chart
              <span aria-hidden="true" className="text-xl opacity-50 transition group-open:rotate-45">+</span>
            </summary>
            <div className="max-w-full overflow-x-auto pb-1">
              <table className="w-full table-fixed border-collapse text-left text-[13px] sm:text-sm">
                <thead>
                  <tr className={'border-b ' + theme.rule}>
                    <th className="w-[30%] py-2 pr-1 text-[10px] font-medium uppercase tracking-[0.08em] opacity-60 sm:w-[22%] sm:pr-3 sm:text-xs sm:tracking-[0.14em]">Size</th>
                    {chart.columns.map((c) => (
                      <th key={c} className="py-2 pr-1 text-center text-xs font-medium uppercase tracking-[0.08em] sm:pr-3 sm:text-left sm:tracking-[0.14em]">
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {chart.rows.map((r) => (
                    <tr key={r.label} className={'border-b ' + theme.rule}>
                      <td className="py-2 pr-1 text-[10px] uppercase tracking-[0.06em] opacity-70 sm:pr-3 sm:text-xs sm:tracking-[0.12em]">{r.label}</td>
                      {r.values.map((v, i) => (
                        <td key={i} className="py-2 pr-1 text-center sm:pr-3 sm:text-left">
                          {v}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 pb-5 text-xs opacity-60">{chart.note}</p>
          </details>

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
        <div className="mx-auto max-w-7xl px-4 py-10 pb-28 sm:px-8 sm:py-14 md:pb-14 lg:px-12">
          <h2 className={theme.display + ' text-3xl'}>More from {brand.name}</h2>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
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

      {/* Sticky mobile reserve bar */}
      <div
        data-sticky-reserve
        className={
          'fixed inset-x-0 bottom-0 z-40 border-t px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur md:hidden ' +
          (isAtelier ? 'border-[#a88952]/40 bg-[#f6f2eb]/95' : 'border-[#2f3a2f]/10 bg-[#faf7f2]/95')
        }
      >
        <div className="flex items-center gap-3">
          <div className="shrink-0">
            <p className={theme.display + ' text-xl leading-none'}>{formatINR(product.price)}</p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.14em] opacity-60">
              {fit === 'custom' ? 'Custom fit' : 'Size ' + size}
            </p>
          </div>
          <button
            type="button"
            onClick={reserve}
            data-sticky-cta
            className={'min-h-12 flex-1 px-4 py-3.5 text-[11px] font-medium uppercase transition ' + theme.cta}
          >
            {cta}
          </button>
        </div>
      </div>

      {selection && <WaitlistModal brand={brand} selection={selection} onClose={() => setSelection(null)} />}
    </div>
  )
}

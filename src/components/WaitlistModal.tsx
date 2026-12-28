import { useEffect, useId, useRef, useState } from 'react'
import type { BrandConfig, Product } from '../config/brands'
import { formatINR } from '../config/brands'
import { track } from '../lib/analytics'
import { normalizeIndianMobile, submitLead } from '../lib/leads'
import { captureUtm } from '../lib/utm'

export interface Selection {
  product: Product
  size: string
  fit: 'standard' | 'custom'
}

interface Props {
  brand: BrandConfig
  selection: Selection
  onClose: () => void
}

const MEASUREMENT_FIELDS = ['Bust', 'Waist', 'Under-bust', 'Blouse length'] as const

export default function WaitlistModal({ brand, selection, onClose }: Props) {
  const isAtelier = brand.line === 'atelier'
  const titleId = useId()
  const inputRef = useRef<HTMLInputElement>(null)
  const [phone, setPhone] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)
  const [measurements, setMeasurements] = useState<Record<string, string>>({})

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    // Avoid popping the keyboard (and iOS zoom/scroll jumps) the moment the sheet opens on touch devices.
    if (window.matchMedia('(pointer: fine)').matches) inputRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  const sizeLabel = selection.fit === 'custom' ? 'Custom-fit measurements' : selection.size

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const normalized = normalizeIndianMobile(phone)
    if (!normalized) {
      setError('Please enter a valid 10-digit Indian WhatsApp number.')
      return
    }
    setError(null)
    setSubmitting(true)
    const filled = Object.fromEntries(Object.entries(measurements).filter(([, v]) => v.trim() !== ''))
    await submitLead({
      id: crypto.randomUUID(),
      submitted_at: new Date().toISOString(),
      line: brand.line,
      brand: brand.name,
      whatsapp: '+91' + normalized,
      sku_id: selection.product.id,
      sku: selection.product.name,
      price: selection.product.price,
      currency: 'INR',
      size: sizeLabel,
      fit: selection.fit,
      ...(selection.fit === 'custom' && Object.keys(filled).length > 0 ? { measurements: filled } : {}),
      page_url: window.location.href,
      landing_path: window.location.pathname,
      utm: captureUtm(),
    })
    track('Lead', {
      content_name: selection.product.name,
      content_category: brand.line,
      content_ids: [selection.product.id],
      value: selection.product.price,
      size: sizeLabel,
      fit: selection.fit,
    })
    setSubmitting(false)
    setDone(true)
  }

  const panel = isAtelier
    ? 'bg-alabaster text-espresso'
    : 'bg-sand text-olive'
  const accentBtn = isAtelier
    ? 'bg-espresso text-alabaster hover:bg-gold'
    : 'rounded-full bg-[#c4623d] text-white hover:bg-[#a84f2f]'
  const accentText = isAtelier ? 'text-gold' : 'text-terracotta'
  const inputBorder = isAtelier ? 'border-espresso/20 focus:border-gold' : 'border-olive/20 focus:border-terracotta'

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-0 backdrop-blur-sm animate-fade-in sm:items-center sm:p-6"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`relative max-h-[90dvh] w-full max-w-lg overflow-y-auto overscroll-contain shadow-2xl animate-sheet-up sm:animate-fade-up rounded-t-2xl ${isAtelier ? 'sm:rounded-none' : 'sm:rounded-3xl'} ${panel}`}
      >
        {/* Mobile bottom-sheet grab handle */}
        <div aria-hidden="true" className="sticky top-0 z-10 flex justify-center pt-2.5 sm:hidden">
          <span className="h-1 w-10 rounded-full bg-current opacity-20" />
        </div>
        <div className="grid grid-cols-[112px_1fr] sm:grid-cols-[150px_1fr]">
          <div className="relative hidden min-h-full sm:block">
            <img src={selection.product.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
          </div>
          <div className="col-span-2 px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-3 sm:col-span-1 sm:p-8">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-2 top-2 flex h-11 w-11 items-center justify-center text-2xl leading-none opacity-60 transition hover:opacity-100 sm:right-3 sm:top-2"
            >
              ×
            </button>

            {done ? (
              <div className="py-6 text-center sm:text-left">
                <p className={`eyebrow ${accentText}`}>{brand.name}</p>
                <h2 id={titleId} className="mt-3 font-serif text-3xl leading-tight">
                  {brand.successTitle}
                </h2>
                <p className="mt-3 text-sm leading-relaxed opacity-75">{brand.successBody}</p>
                <button type="button" onClick={onClose} className={`mt-6 w-full px-6 py-3 text-xs uppercase tracking-[0.22em] transition ${accentBtn}`}>
                  Continue browsing
                </button>
              </div>
            ) : (
              <>
                <p className={`eyebrow ${accentText}`}>{isAtelier ? 'By invitation' : 'Early access'}</p>
                <h2 id={titleId} className="mt-2 pr-8 font-serif text-[1.75rem] leading-tight sm:text-3xl">
                  {brand.modalTitle}
                </h2>
                <p className="mt-2 text-sm leading-relaxed opacity-75">{brand.modalBody}</p>

                <div className="mt-4 flex items-center gap-3 border-y border-current/10 py-3 text-sm">
                  <img
                    src={selection.product.image}
                    alt=""
                    className={`h-14 w-11 shrink-0 object-cover object-top sm:hidden ${isAtelier ? '' : 'rounded-md'}`}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-medium leading-snug">{selection.product.name}</p>
                    <p className="mt-0.5 text-xs opacity-65">
                      {selection.fit === 'custom' ? 'Custom fit' : `Size ${selection.size}`}
                    </p>
                  </div>
                  <p className="shrink-0 font-serif text-xl">{formatINR(selection.product.price)}</p>
                </div>

                <form onSubmit={handleSubmit} className="mt-4" noValidate>
                  {isAtelier && selection.fit === 'custom' && (
                    <fieldset className="mb-4">
                      <legend className="mb-2 text-xs opacity-70">Optional measurements (inches) — or we'll do a WhatsApp fit check</legend>
                      <div className="grid grid-cols-2 gap-2">
                        {MEASUREMENT_FIELDS.map((f) => (
                          <input
                            key={f}
                            inputMode="decimal"
                            placeholder={f}
                            aria-label={`${f} in inches`}
                            value={measurements[f] ?? ''}
                            onChange={(e) => setMeasurements((m) => ({ ...m, [f]: e.target.value }))}
                            className={`w-full border bg-transparent px-3 py-2.5 text-base outline-none ${inputBorder}`}
                          />
                        ))}
                      </div>
                    </fieldset>
                  )}

                  <label htmlFor="whatsapp" className="mb-1.5 block text-xs uppercase tracking-[0.18em] opacity-70">
                    WhatsApp number
                  </label>
                  <div className={`flex items-stretch border bg-white/60 ${inputBorder}`}>
                    <span className="flex items-center border-r border-current/10 px-3 text-sm opacity-70">+91</span>
                    <input
                      ref={inputRef}
                      id="whatsapp"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel-national"
                      placeholder="98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      aria-invalid={error ? true : undefined}
                      className="w-full bg-transparent px-3 py-3 text-base outline-none"
                    />
                  </div>
                  {error && <p className="mt-2 text-xs text-red-700">{error}</p>}

                  <button
                    type="submit"
                    disabled={submitting}
                    className={`mt-4 min-h-12 w-full px-6 py-3.5 text-xs uppercase tracking-[0.22em] transition disabled:opacity-60 ${accentBtn}`}
                  >
                    {submitting ? 'Reserving…' : isAtelier ? 'Request Private Access' : 'Join the First Drop'}
                  </button>
                  <p className="mt-3 text-center text-[11px] leading-relaxed opacity-55">
                    No payment is taken now. We'll only use your number to share early access to this drop.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { atelierBrand, resortBrand, type BrandConfig } from '../config/brands'
import { isPixelConfigured } from '../lib/analytics'
import { isWebhookConfigured, readLocalLeads } from '../lib/leads'

function StatusPill({ ok, label, detail }: { ok: boolean; label: string; detail: string }) {
  return (
    <div className="flex items-start gap-3">
      <span className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${ok ? 'bg-emerald-500' : 'bg-amber-500'}`} />
      <div>
        <p className="text-sm font-medium text-stone-800">
          {label}: <span className={ok ? 'text-emerald-700' : 'text-amber-700'}>{ok ? 'Configured' : 'Not set'}</span>
        </p>
        <p className="text-xs text-stone-500">{detail}</p>
      </div>
    </div>
  )
}

function PreviewCard({ brand, path }: { brand: BrandConfig; path: string }) {
  const isAtelier = brand.line === 'atelier'
  const origin = typeof window !== 'undefined' ? window.location.origin + import.meta.env.BASE_URL.replace(/\/$/, '') : ''
  const url = `${origin}${path}`
  const adUrl = `${url}?utm_source=instagram&utm_medium=paid&utm_campaign=${brand.line}_validation&utm_content=creative_a`
  return (
    <div className={`flex flex-col overflow-hidden border ${isAtelier ? 'border-gold/30 bg-alabaster text-espresso' : 'border-terracotta/25 bg-sand text-olive'}`}>
      <div className="relative aspect-[16/10] overflow-hidden">
        <img src={brand.heroImage} alt={brand.heroImageAlt} className="h-full w-full object-cover" />
        <span className={`absolute left-4 top-4 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-white ${isAtelier ? 'bg-espresso' : 'bg-terracotta'}`}>
          {path}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className={`eyebrow ${isAtelier ? 'text-gold' : 'text-terracotta'}`}>{isAtelier ? 'Atelier line' : 'Resort line'}</p>
        <h2 className="mt-2 font-serif text-3xl">{brand.name}</h2>
        <p className="mt-1 text-sm opacity-70">
          {isAtelier ? 'Custom designer blouses & corsets' : 'Bikinis & sarongs'} · {brand.priceRange} · {brand.products.length} SKUs
        </p>
        <dl className="mt-5 space-y-3 text-xs">
          <div>
            <dt className="uppercase tracking-[0.18em] opacity-55">Ad landing URL</dt>
            <dd className="mt-1 break-all font-mono text-[12px]">{url}</dd>
          </div>
          <div>
            <dt className="uppercase tracking-[0.18em] opacity-55">Example URL with UTMs</dt>
            <dd className="mt-1 break-all font-mono text-[12px]">{adUrl}</dd>
          </div>
        </dl>
        <Link
          to={path}
          className={`mt-6 inline-flex justify-center px-6 py-3 text-[11px] uppercase tracking-[0.22em] transition ${isAtelier ? 'bg-espresso text-alabaster hover:bg-gold' : 'bg-terracotta text-white hover:bg-terracotta-dark'}`}
        >
          Open {isAtelier ? 'atelier' : 'resort'} storefront
        </Link>
      </div>
    </div>
  )
}

export default function Hub() {
  useEffect(() => {
    document.title = 'Validation Hub — Resort & Atelier'
  }, [])
  const pixel = isPixelConfigured()
  const webhook = isWebhookConfigured()
  const localCount = readLocalLeads().length

  return (
    <div className="min-h-screen bg-stone-100 font-sans text-stone-800">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <p className="eyebrow text-stone-500">Internal · Validation Hub</p>
        <h1 className="mt-3 font-serif text-4xl sm:text-5xl">Dual-line ad validation</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone-600">
          Send each Instagram ad to its own storefront so the two price tiers never clash. Both pages capture WhatsApp
          waitlist leads with the selected SKU, size and UTM parameters.
        </p>

        <div className="mt-8 grid gap-4 border border-stone-200 bg-white p-5 sm:grid-cols-3">
          <StatusPill
            ok={pixel}
            label="Meta Pixel"
            detail={pixel ? 'Pixel loads and tracks ViewContent, AddToCart, InitiateCheckout, Lead.' : 'Set VITE_META_PIXEL_ID in your hosting env vars. Events log to the console meanwhile.'}
          />
          <StatusPill
            ok={webhook}
            label="Lead webhook"
            detail={webhook ? 'Leads POST as JSON to VITE_LEAD_WEBHOOK_URL.' : 'Set VITE_LEAD_WEBHOOK_URL. Until then leads stay only in each visitor’s browser.'}
          />
          <div className="flex items-start gap-3">
            <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-stone-400" />
            <div>
              <p className="text-sm font-medium text-stone-800">Leads in this browser: {localCount}</p>
              <p className="text-xs text-stone-500">Local backup copy (localStorage key “validation_leads”).</p>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <PreviewCard brand={resortBrand} path="/resort" />
          <PreviewCard brand={atelierBrand} path="/atelier" />
        </div>

        <p className="mt-10 text-xs text-stone-500">
          Edit brand names, SKUs, prices and images in <code className="font-mono">src/config/brands.ts</code>. Don’t run ads to this hub page.
        </p>
      </div>
    </div>
  )
}

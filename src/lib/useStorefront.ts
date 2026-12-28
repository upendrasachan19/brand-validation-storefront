import { useEffect, useRef, useState } from 'react'
import { brands, type LineId, type Product } from '../config/brands'
import type { Selection } from '../components/WaitlistModal'
import { track } from './analytics'

/** Shared analytics + waitlist state for both storefront layouts. */
export function useStorefront(line: LineId, background: string) {
  const brand = brands[line]
  const [selection, setSelection] = useState<Selection | null>(null)
  const viewed = useRef(false)
  const sizedOnce = useRef(new Set<string>())

  useEffect(() => {
    document.title = `${brand.name} — ${brand.tagline}`
    document.body.style.backgroundColor = background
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
  }, [brand, line, background])

  function handleSizeChosen(product: Product) {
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

  return { brand, selection, closeModal: () => setSelection(null), handleSizeChosen, handleReserve }
}

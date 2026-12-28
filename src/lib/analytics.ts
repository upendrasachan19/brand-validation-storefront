/**
 * Meta Pixel wrapper.
 * - Loads the pixel only when VITE_META_PIXEL_ID is set.
 * - Otherwise safely no-ops and logs events to the console in development.
 */
import type { LineId } from '../config/brands'

export type PixelEvent = 'ViewContent' | 'AddToCart' | 'InitiateCheckout' | 'Lead'

export interface EventParams {
  content_name: string
  content_category: LineId
  content_ids?: string[]
  value?: number
  currency?: 'INR'
  line?: LineId
  size?: string
  fit?: string
  [key: string]: unknown
}

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void
  queue?: unknown[]
  push?: unknown
  loaded?: boolean
  version?: string
}

declare global {
  interface Window {
    fbq?: Fbq
    _fbq?: Fbq
  }
}

const PIXEL_ID = (import.meta.env.VITE_META_PIXEL_ID ?? '').trim()
let initialized = false

export const isPixelConfigured = () => PIXEL_ID.length > 0

export function initPixel() {
  if (initialized || typeof window === 'undefined') return
  initialized = true
  if (!PIXEL_ID) {
    if (import.meta.env.DEV) console.info('[analytics] VITE_META_PIXEL_ID not set — Meta Pixel disabled.')
    return
  }
  if (!window.fbq) {
    const fbq = function (...args: unknown[]) {
      if (fbq.callMethod) fbq.callMethod(...args)
      else fbq.queue?.push(args)
    } as Fbq
    fbq.push = fbq
    fbq.loaded = true
    fbq.version = '2.0'
    fbq.queue = []
    window.fbq = fbq
    if (!window._fbq) window._fbq = fbq
    const script = document.createElement('script')
    script.async = true
    script.src = 'https://connect.facebook.net/en_US/fbevents.js'
    document.head.appendChild(script)
  }
  window.fbq('init', PIXEL_ID)
  window.fbq('track', 'PageView')
}

export function track(event: PixelEvent, params: EventParams) {
  const payload: EventParams = { currency: 'INR', line: params.content_category, ...params }
  if (PIXEL_ID && window.fbq) {
    window.fbq('track', event, payload)
  }
  if (import.meta.env.DEV || !PIXEL_ID) {
    console.info(`[analytics] ${event}`, payload)
  }
}

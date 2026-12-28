export const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const
export type UtmKey = (typeof UTM_KEYS)[number]
export type UtmParams = Partial<Record<UtmKey, string>> & { fbclid?: string }

const STORAGE_KEY = 'validation_utm'

/** Reads UTM params from the current URL and remembers them for the session (so they survive in-app navigation). */
export function captureUtm(): UtmParams {
  if (typeof window === 'undefined') return {}
  const search = new URLSearchParams(window.location.search)
  const found: UtmParams = {}
  for (const key of UTM_KEYS) {
    const v = search.get(key)
    if (v) found[key] = v
  }
  const fbclid = search.get('fbclid')
  if (fbclid) found.fbclid = fbclid
  try {
    if (Object.keys(found).length > 0) {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(found))
      return found
    }
    const stored = sessionStorage.getItem(STORAGE_KEY)
    return stored ? (JSON.parse(stored) as UtmParams) : {}
  } catch {
    return found
  }
}

import type { LineId } from '../config/brands'
import type { UtmParams } from './utm'

export interface Lead {
  id: string
  submitted_at: string
  line: LineId
  brand: string
  whatsapp: string
  sku_id: string
  sku: string
  price: number
  currency: 'INR'
  size: string
  fit: 'standard' | 'custom'
  measurements?: Record<string, string>
  page_url: string
  landing_path: string
  utm: UtmParams
}

export const LEADS_STORAGE_KEY = 'validation_leads'

const WEBHOOK = (import.meta.env.VITE_LEAD_WEBHOOK_URL ?? '').trim()
export const isWebhookConfigured = () => WEBHOOK.length > 0

/** Normalises an Indian mobile number to 10 digits, or returns null if invalid. Accepts +91, 91, 0 prefixes and spaces/dashes. */
export function normalizeIndianMobile(input: string): string | null {
  let digits = input.replace(/\D/g, '')
  if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2)
  else if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1)
  return /^[6-9]\d{9}$/.test(digits) ? digits : null
}

function saveLocally(lead: Lead) {
  try {
    const existing = JSON.parse(localStorage.getItem(LEADS_STORAGE_KEY) ?? '[]') as Lead[]
    existing.push(lead)
    localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(existing))
  } catch {
    /* storage unavailable (private mode) — ignore */
  }
}

export function readLocalLeads(): Lead[] {
  try {
    return JSON.parse(localStorage.getItem(LEADS_STORAGE_KEY) ?? '[]') as Lead[]
  } catch {
    return []
  }
}

/**
 * Always stores the lead in localStorage (fallback / backup), then POSTs JSON to the webhook if configured.
 * Sent as text/plain to avoid a CORS preflight, which keeps Google Apps Script endpoints working.
 */
export async function submitLead(lead: Lead): Promise<{ webhookSent: boolean }> {
  saveLocally(lead)
  if (!WEBHOOK) {
    if (import.meta.env.DEV) console.info('[leads] No VITE_LEAD_WEBHOOK_URL — lead saved to localStorage only.', lead)
    return { webhookSent: false }
  }
  try {
    await fetch(WEBHOOK, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(lead),
      keepalive: true,
    })
    return { webhookSent: true }
  } catch (err) {
    console.warn('[leads] Webhook failed — lead kept in localStorage.', err)
    return { webhookSent: false }
  }
}

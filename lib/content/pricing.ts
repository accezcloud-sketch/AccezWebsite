/**
 * Pricing shared by both solutions (team decision, 18 Dec 2026, spec v2 of
 * 19 Dec 2026): free to join, no plans, and one processing fee on bookings made
 * through 3eesh.life or paid through Accez. Property management also offers
 * an optional channel manager add-on. Prices include VAT where it applies.
 *
 * Every page, FAQ answer, structured data block and llms.txt line reads its
 * numbers from here, so a price reads the same everywhere it appears.
 */
import type { Locale } from '@/lib/i18n'

/** The processing fee on each booking it applies to, in percent. */
export const PLATFORM_FEE_PERCENT = 1

/** The processing fee as it is written on the site: "1%". */
export const PLATFORM_FEE = `${PLATFORM_FEE_PERCENT}%`

/**
 * The property management channel manager add-on (RoomCloud), per month.
 * Set in US dollars by the team; the riyal price uses the fixed rate of
 * SAR 3.75 to the dollar.
 */
export const CHANNEL_MANAGER_ADD_ON = { monthlyUsd: 30, monthlySar: 30 * 3.75 } as const

/** "SAR 112.50" in English, "112.50 ريال" in Arabic. Whole amounts have no decimals. */
export function formatSar(amount: number, locale: Locale): string {
  const n = Number.isInteger(amount) ? String(amount) : amount.toFixed(2)
  return locale === 'ar' ? `${n} ريال` : `SAR ${n}`
}

/** One pricing card. */
export interface PriceCard {
  name: string
  tagline?: string
  /** The big figure: "Free" or a monthly price. */
  price: string
  /** Shown after the price: "to join", or "/mo (USD 30)". */
  priceNote?: string
  /** The processing fee badge, when the card has one. */
  fee?: { value: string; suffix: string }
  cta: { label: string; href: string; external?: boolean }
  highlight: boolean
  features: string[]
  /** An optional extra shown inside the card, under the features (not a separate plan). */
  addOn?: { title: string; tagline: string; price: string; priceNote: string; features: string[] }
}

/** Everything a pricing section shows, in one language. */
export interface PricingCopy {
  eyebrow: string
  titleLead: string
  titleAccent: string
  /** Removed by the owner (30 Dec 2026): the cards and the FAQ carry the details. */
  subtitle?: string
  cards: PriceCard[]
  /** An optional line under the cards, with a link. */
  footnote?: { text: string; linkLabel: string; href: string }
}

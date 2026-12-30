/**
 * Copy for the homepage pricing overview, and metadata for each solution's
 * pricing page (/pricing/<solution>). The bare /pricing/ address redirects to
 * the property-manager plans (vercel.json), which is what it always showed.
 */
import type { Metadata } from 'next'
import { staticPageMetadata } from '@/lib/content/pageMetadata'
import type { Locale } from '@/lib/i18n'
import type { PlatformSolution } from './solutions'

export const PRICING_OVERVIEW_COPY = {
  en: {
    title: 'Pricing for every side of the platform',
    subtitle: 'Accez is one platform with two solutions. Both are free to join, with a 1% processing fee on property management bookings paid through Accez and on bookings made through 3eesh.life.',
    see: 'See pricing',
    startsFree: 'Start free',
  },
  ar: {
    title: 'أسعار لكل جانب من المنصة',
    subtitle: 'أكسيز منصة واحدة بحلّين. الانضمام إلى كليهما مجاني، مع رسوم معالجة 1% على حجوزات إدارة العقارات المدفوعة عبر أكسيز وعلى الحجوزات التي تتم عبر 3eesh.life.',
    see: 'عرض الأسعار',
    startsFree: 'ابدأ مجانًا',
  },
} as const

export function solutionPricingMetadata(solution: PlatformSolution, locale: Locale): Metadata {
  const ar = locale === 'ar'
  return staticPageMetadata({
    route: solution.pricingHref,
    locale,
    // A branded solution (3eesh.life, same name in both languages) leads with its brand.
    title:
      solution.name.en === solution.name.ar
        ? ar ? `أسعار ${solution.name.ar} للأنشطة الخدمية` : `${solution.name.en} Pricing for Service Businesses`
        : ar ? `الأسعار ${solution.audience.ar}` : `Pricing ${solution.audience.en.replace(/^For /, 'for ')}`,
    description: solution.pricingDescription[locale],
  })
}

/**
 * Site-level structured data (schema.org JSON-LD).
 *
 * Every block points at the single Organization defined in app/layout.tsx
 * (`#organization`) instead of restating the company, so search engines see
 * one entity, not several.
 */
import { localeUrl, SITE_URL, type Locale } from '@/lib/i18n'
import { solutionByKey } from '@/lib/platform/solutions'
import { SITE_DESCRIPTION } from '@/lib/site'
import { CHANNEL_MANAGER_ADD_ON, PLATFORM_FEE } from './pricing'

export const ORGANIZATION_ID = `${SITE_URL}/#organization`
export const WEBSITE_ID = `${SITE_URL}/#website`

/**
 * Site-wide Organization entity.
 *
 * `sameAs` is what lets Google and AI systems resolve every scattered mention
 * of "Accez" — the X account, the LinkedIn page, the YouTube channel — to one
 * entity instead of several unrelated ones. The profiles were already linked in
 * the footer; this is the machine-readable version of the same facts.
 *
 * Rendered server-side as a raw <script> so it appears in the static HTML. Do
 * not switch this to next/script — that injects client-side and would make it
 * invisible to every crawler that doesn't execute JavaScript.
 */
export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: 'Accez',
    alternateName: 'Accez Cloud',
    legalName: 'Cloud Valley LLC',
    url: 'https://www.accez.cloud',
    logo: {
      '@type': 'ImageObject',
      url: 'https://www.accez.cloud/images/accez-logo.png',
    },
    description:
      SITE_DESCRIPTION,
    // The office shown on the About page and in the contact section.
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Almalqa',
      addressLocality: 'Riyadh',
      addressCountry: 'SA',
    },
    areaServed: {
      '@type': 'Country',
      name: 'Saudi Arabia',
    },
    sameAs: [
      'https://x.com/accez_cloud',
      'https://www.linkedin.com/company/accez-cloud/',
      'https://www.youtube.com/@accez-cloud',
      'https://www.instagram.com/accez.cloud',
      'https://www.facebook.com/profile.php?id=61569153550177',
    ],
  }
}

/** The pricing page of one solution, as an absolute URL (bare /pricing/ only redirects). */
export function pricingUrl(solutionKey: string, locale: Locale): string {
  const solution = solutionByKey(solutionKey)
  if (!solution) throw new Error(`Unknown solution: ${solutionKey}`)
  return localeUrl(solution.pricingHref, locale)
}

/** WebSite: the site name Google can show in results, in both languages. */
export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: 'Accez',
    alternateName: 'Accez Cloud',
    url: `${SITE_URL}/`,
    inLanguage: ['en', 'ar'],
    publisher: { '@id': ORGANIZATION_ID },
  }
}

/**
 * The product, for the homepage in either language. The offers are property
 * management's (free to join with a processing fee per booking, and the
 * channel manager add-on; numbers from lib/content/pricing.ts), so they
 * point at that pricing page.
 */
export function softwareApplicationSchema(locale: Locale, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Accez',
    alternateName: 'Accez Cloud',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    description,
    url: localeUrl('', locale),
    inLanguage: locale,
    provider: { '@id': ORGANIZATION_ID },
    // Full rich-result eligibility also needs aggregateRating or review; those
    // are deliberately absent because Accez has no published review data.
    offers: [
      {
        '@type': 'Offer',
        name: locale === 'ar' ? 'أكسيز لإدارة العقارات' : 'Accez property management',
        description: locale === 'ar'
          ? `الانضمام مجاني، مع رسوم معالجة ${PLATFORM_FEE} على كل حجز وحدة وكل حجز خدمة يُدفع عبر أكسيز. الأسعار شاملة ضريبة القيمة المضافة حيثما تنطبق.`
          : `Free to join, with a ${PLATFORM_FEE} processing fee on each unit reservation and service booking paid through Accez. Prices include VAT where it applies.`,
        price: 0,
        priceCurrency: 'SAR',
        availability: 'https://schema.org/InStock',
        url: pricingUrl('property-managers', locale),
      },
      {
        '@type': 'Offer',
        name: locale === 'ar' ? 'إضافة مدير القنوات' : 'Channel manager add-on',
        description: locale === 'ar'
          ? 'مدير القنوات RoomCloud الاختياري، يُفوتر شهريًا. شامل ضريبة القيمة المضافة حيثما تنطبق.'
          : 'Optional RoomCloud channel manager, billed monthly. VAT included where it applies.',
        price: CHANNEL_MANAGER_ADD_ON.monthlySar,
        priceCurrency: 'SAR',
        priceSpecification: { '@type': 'UnitPriceSpecification', price: CHANNEL_MANAGER_ADD_ON.monthlySar, priceCurrency: 'SAR', billingDuration: 'P1M' },
        availability: 'https://schema.org/InStock',
        url: pricingUrl('property-managers', locale),
      },
    ],
    // Only features in notes/PRODUCT_FACTS.md (no e-signing, no campaigns).
    featureList: [
      'Reservations',
      'Channel sync with Airbnb, Booking.com and Expedia (add-on)',
      'Availability calendar',
      'Leases and rent payments',
      'Owners and payouts',
      'Sale units and developer projects',
      'Billing, invoices and refunds',
      'Work orders',
      'Email templates, SMS and one inbox',
      '3eesh.life bookings and marketplace for service businesses',
    ],
  }
}

/** 3eesh.life, for its page in either language. */
export function providerMarketplaceSchema(locale: Locale, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: '3eesh.life',
    serviceType: 'Online booking and marketplace listing for service businesses',
    provider: { '@id': ORGANIZATION_ID },
    areaServed: 'SA',
    description,
    inLanguage: locale,
    offers: {
      '@type': 'Offer',
      description: locale === 'ar'
        ? `الانضمام مجاني، مع رسوم معالجة ${PLATFORM_FEE} على كل حجز يجريه العميل عبر 3eesh.life. الأسعار شاملة ضريبة القيمة المضافة حيثما تنطبق.`
        : `Free to join, with a ${PLATFORM_FEE} processing fee on each booking a customer makes through 3eesh.life. Prices include VAT where it applies.`,
      price: 0,
      priceCurrency: 'SAR',
      availability: 'https://schema.org/InStock',
      url: pricingUrl('3eesh-life', locale),
    },
  }
}

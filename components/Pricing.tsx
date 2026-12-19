import type { Locale } from '@/lib/i18n'
import { PM_PRICING_COPY } from '@/lib/content/pmPlans'
import PriceCards from '@/components/pricing/PriceCards'

/**
 * Property management pricing. On the property management page this is one
 * section (`h2`); on its pricing page it is the page's subject, so its title
 * is the `h1`.
 */
export default function Pricing({ headingLevel = 'h2', locale }: { headingLevel?: 'h1' | 'h2'; locale: Locale }) {
  return <PriceCards id="pricing" copy={PM_PRICING_COPY[locale]} headingLevel={headingLevel} locale={locale} />
}

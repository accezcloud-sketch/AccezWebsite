import type { Locale } from '@/lib/i18n'
import { PM_PRICING_COPY } from '@/lib/content/pmPlans'
import PriceCards from '@/components/pricing/PriceCards'
import SolutionLogo from '@/components/ui/SolutionLogo'
import { solutionByKey } from '@/lib/platform/solutions'

/**
 * Property management pricing. On the property management page this is one
 * section (`h2`); on its pricing page it is the page's subject, so its title
 * is the `h1`.
 */
export default function Pricing({ headingLevel = 'h2', locale }: { headingLevel?: 'h1' | 'h2'; locale: Locale }) {
  const copy = PM_PRICING_COPY[locale]
  return (
    <PriceCards
      id="pricing"
      copy={copy}
      eyebrow={<><SolutionLogo solution={solutionByKey('property-managers')!} />{copy.eyebrow}</>}
      headingLevel={headingLevel}
      locale={locale}
    />
  )
}

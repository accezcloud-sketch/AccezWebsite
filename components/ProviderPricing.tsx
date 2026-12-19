import type { Locale } from '@/lib/i18n'
import { PROVIDER_PRICING_COPY } from '@/lib/content/providerPricing'
import PriceCards from '@/components/pricing/PriceCards'
import SolutionLogo from '@/components/ui/SolutionLogo'
import { solutionByKey } from '@/lib/platform/solutions'

/** 3eesh.life pricing. Used on the 3eesh.life page and its pricing page. */
export default function ProviderPricing({ headingLevel = 'h2', locale }: { headingLevel?: 'h1' | 'h2'; locale: Locale }) {
  const copy = PROVIDER_PRICING_COPY[locale]
  return (
    <PriceCards
      id="provider-pricing"
      copy={copy}
      eyebrow={<><SolutionLogo solution={solutionByKey('3eesh-life')!} />{copy.eyebrow}</>}
      headingLevel={headingLevel}
      locale={locale}
    />
  )
}

import type { Metadata } from 'next'
import { getAllPosts } from '@/lib/blog'
import { buildLlmsTxt, type LlmsLink } from '@/lib/content/llms'
import { TOPICS } from '@/lib/content/topics'
import { localeUrl } from '@/lib/i18n'
import { SITE_DESCRIPTION, SITE_NAME } from '@/lib/site'
import { solutionPricingMetadata } from '@/lib/platform/pricingPages'
import { PLATFORM_SOLUTIONS, solutionByKey } from '@/lib/platform/solutions'
import { solutionPageMetadata } from '@/components/solutions/solutionPages'
import { CHANNEL_MANAGER_ADD_ON, PLATFORM_FEE, formatSar } from '@/lib/content/pricing'
import { PROVIDER_LOGIN, PROVIDER_SIGN_UP } from '@/lib/links'
import { PROVIDER_PRICING_COPY } from '@/lib/content/providerPricing'
import { subpageMetadata } from '@/components/solutions/subpageRoute'
import { subpageHref, subpagesOf } from '@/lib/platform/subpages'
import { INTEGRATIONS_HREF } from '@/lib/platform/integrations'
import { integrationsHubMetadata } from '@/components/integrations/IntegrationsHub'
import { metadata as faq } from '../faq/page'
import { metadata as about } from '../about/page'
import { metadata as support } from '../support/page'
import { metadata as regulationsHub } from '../resources/saudi-regulations/page'
import { REGULATIONS_HUB_ROUTE } from '@/lib/resources/routes'

/**
 * /llms.txt, generated at build time from each page's own title and
 * description, so it always matches what the site says.
 */
export const dynamic = 'force-static'

const titleOf = (m: Metadata) => (typeof m.title === 'string' ? m.title : m.title && 'absolute' in m.title ? m.title.absolute : '')
const page = (route: string, m: Metadata): LlmsLink => ({
  title: titleOf(m),
  url: localeUrl(route, 'en'),
  description: m.description ?? undefined,
})

/** A solution's page, from its registry entry and its own metadata. */
const solutionPage = (key: string): LlmsLink => {
  const solution = solutionByKey(key)!
  return page(solution.href, solutionPageMetadata(solution, 'en'))
}

/** A solution's page followed by its module and customer pages. */
const solutionPages = (key: string): LlmsLink[] => [
  solutionPage(key),
  ...subpagesOf(key, 'module').map((p) => page(subpageHref(p), subpageMetadata(p, 'en'))),
]

export function GET() {
  const posts = getAllPosts()
  const body = buildLlmsTxt({
    name: SITE_NAME,
    summary: SITE_DESCRIPTION,
    details: [
      'Market: Saudi Arabia. The whole site is available in Arabic at https://www.accez.cloud/ar/.',
      `Accez is one platform with ${PLATFORM_SOLUTIONS.length} solutions: ${PLATFORM_SOLUTIONS.map((s) => `${s.name.en} (${s.roleSummary.en.toLowerCase()})`).join(' and ')}. Each has its own pricing page.`,
      `Pricing, the same for both solutions: free to join, no monthly plans, and a ${PLATFORM_FEE} platform fee on each booking. Card processing through Stripe or Tap is charged separately.`,
      `Property management: ${PLATFORM_FEE} of each unit reservation and service booking, no limits on properties or units, and an optional channel manager add-on (RoomCloud, synced with Airbnb, Booking.com and Expedia) at ${formatSar(CHANNEL_MANAGER_ADD_ON.monthlySar, 'en')} a month (USD ${CHANNEL_MANAGER_ADD_ON.monthlyUsd}).`,
      `3eesh.life: ${PLATFORM_FEE} of every booking, whether the customer pays online or at the venue. Business sign up: ${PROVIDER_SIGN_UP}. Business sign in: ${PROVIDER_LOGIN}.`,
    ],
    sections: [
      { heading: 'Property management solution', links: solutionPages('property-managers') },
      { heading: '3eesh.life (bookings for service businesses)', links: solutionPages('3eesh-life') },
      {
        heading: 'Integrations',
        links: [page(INTEGRATIONS_HREF, integrationsHubMetadata('en'))],
      },
      {
        heading: 'Pricing',
        links: PLATFORM_SOLUTIONS.map((s) => page(s.pricingHref, solutionPricingMetadata(s, 'en'))),
      },
      { heading: 'Company and help', links: [page('faq', faq), page('about', about), page('support', support)] },
      {
        heading: 'Free resources',
        links: [
          page(REGULATIONS_HUB_ROUTE, regulationsHub),
        ],
      },
      {
        heading: 'Blog topics',
        links: TOPICS.map((t) => ({ title: t.label.en, url: localeUrl(`blog/topic/${t.key}`, 'en') })),
      },
      {
        heading: 'Latest articles',
        links: posts.slice(0, 10).map((p) => ({ title: p.title, url: localeUrl(`blog/${p.slug}`, 'en'), description: p.metaDescription || p.excerpt })),
      },
    ],
  })
  return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8' } })
}

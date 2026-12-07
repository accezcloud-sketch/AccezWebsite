import { Check } from 'lucide-react'
import type { Locale } from '@/lib/i18n'
import { PROVIDER_SIGN_UP } from '@/lib/links'
import { PROVIDER_PRICING_COPY } from '@/lib/content/providerPricing'
import SectionHeader from '@/components/SectionHeader'
import SolutionLogo from '@/components/ui/SolutionLogo'
import { solutionByKey } from '@/lib/platform/solutions'

/** 3eesh.life plans. Used on the 3eesh.life and Pricing pages. */
export default function ProviderPricing({ headingLevel = 'h2', locale: language }: { headingLevel?: 'h1' | 'h2'; locale: Locale }) {
  const isRTL = language === 'ar'
  const p = PROVIDER_PRICING_COPY[language]
  const arrow = (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ transform: isRTL ? 'scaleX(-1)' : undefined }} aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )

  return (
            <section id="provider-pricing" className="py-20" style={{ background: 'var(--section-bg, var(--bg))' }}>
        <div className="container mx-auto px-4">
          <div>
            <SectionHeader eyebrow={<><SolutionLogo solution={solutionByKey('3eesh-life')!} />{p.pricingEyebrow}</>} lead={p.pricingTitleLead} accent={p.pricingTitleAccent} subtitle={p.pricingSubtitle} isRTL={isRTL} headingLevel={headingLevel} />
          </div>


          <div className={`grid grid-cols-1 gap-5 mx-auto items-stretch ${p.plans.length === 2 ? 'md:grid-cols-2 max-w-4xl' : 'md:grid-cols-3 max-w-6xl'}`}>
            {p.plans.map((plan, i) => (
              <div key={plan.name} className="h-full">
                <div
                  className="ui-card relative flex flex-col p-6 h-full"
                  style={plan.highlight ? { borderColor: 'var(--accent-line)', boxShadow: '0 0 0 1px var(--accent-line), 0 8px 24px rgb(var(--shadow-rgb) / calc(0.16 * var(--shadow-k)))' } : undefined}
                >
                  {plan.highlight && (
                    <span
                      className="absolute -top-3 start-6 px-2.5 py-0.5 rounded-md text-xs font-medium"
                      style={{ background: 'var(--accent-solid)', color: 'var(--on-accent)', boxShadow: '0 0 0 1px var(--accent-ring)' }}
                    >
                      {p.mostPopular}
                    </span>
                  )}

                  <h3 className="text-strong font-semibold mb-1" style={{ fontSize: 18 }}>{plan.name}</h3>
                  <p className="mb-4" style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>{plan.tagline}</p>

                  <div className="flex items-end gap-1.5 mb-2">
                    <span className="hero-display text-strong tabular-nums" style={{ fontSize: 34 }}>{plan.price}</span>
                    {plan.price !== p.plans[0].price && (
                      <span className="mb-1.5" style={{ fontSize: 14, color: 'var(--text-faint)' }}>{p.perMonth}</span>
                    )}
                  </div>

                  {/* Platform fee: stated only where the plan data gives one */}
                  {'platformFee' in plan && plan.platformFee ? (
                    <div
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg mb-6 self-start"
                      style={{ background: 'var(--accent-dim)', border: '1px solid var(--accent-line)' }}
                    >
                      <span className="font-semibold" style={{ fontSize: 13, color: 'var(--accent-hi)' }}>{plan.platformFee}</span>
                      <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{p.feeSuffix}</span>
                    </div>
                  ) : (
                    <div className="mb-6" aria-hidden="true" />
                  )}

                  <a
                    href={PROVIDER_SIGN_UP}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl font-semibold transition-[background-color,border-color,box-shadow] duration-150 mb-6"
                    style={
                      plan.highlight
                        ? { background: 'var(--accent-solid)', color: 'var(--on-accent)', boxShadow: '0 0 0 1px var(--accent-ring)', fontSize: 14.5 }
                        : { background: 'var(--surface-hi)', border: '1px solid var(--border-hi)', color: 'var(--text)', fontSize: 14.5 }
                    }
                  >
                    {plan.cta}{arrow}
                  </a>

                  <ul className="flex flex-col gap-3 mt-auto">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <span className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: 'var(--accent-dim)' }}>
                          <Check size={11} color="var(--accent-hi)" strokeWidth={2.5} />
                        </span>
                        <span style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
  )
}

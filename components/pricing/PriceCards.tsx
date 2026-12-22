import type { ReactNode } from 'react'
import { Check } from 'lucide-react'
import { localeHref, type Locale } from '@/lib/i18n'
import type { PricingCopy } from '@/lib/content/pricing'
import SectionHeader from '@/components/SectionHeader'

/**
 * A pricing section: heading, one card per offer, and an optional footnote.
 * Both solutions use it, each with its own copy from lib/content.
 */
export default function PriceCards({
  id,
  copy,
  eyebrow,
  headingLevel = 'h2',
  locale,
}: {
  id: string
  copy: PricingCopy
  /** Replaces the text eyebrow, e.g. with a logo. */
  eyebrow?: ReactNode
  headingLevel?: 'h1' | 'h2'
  locale: Locale
}) {
  const isRTL = locale === 'ar'
  const columns = copy.cards.length === 1 ? 'max-w-md' : copy.cards.length === 2 ? 'md:grid-cols-2 max-w-4xl' : 'md:grid-cols-3 max-w-6xl'
  const arrow = (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ transform: isRTL ? 'scaleX(-1)' : undefined }} aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )

  return (
    <section id={id} className="py-20" style={{ background: 'var(--section-bg, var(--bg))' }}>
      <div className="container mx-auto px-4">
        <SectionHeader eyebrow={eyebrow ?? copy.eyebrow} lead={copy.titleLead} accent={copy.titleAccent} subtitle={copy.subtitle} isRTL={isRTL} headingLevel={headingLevel} />

        <div className={`grid grid-cols-1 gap-5 mx-auto items-stretch ${columns}`}>
          {copy.cards.map((card) => (
            <div key={card.name} className="h-full">
              <div
                className="ui-card relative flex flex-col p-6 h-full"
                style={card.highlight ? { borderColor: 'var(--accent-line)', boxShadow: '0 0 0 1px var(--accent-line), 0 8px 24px rgb(var(--shadow-rgb) / calc(0.16 * var(--shadow-k)))' } : undefined}
              >
                <h3 className={`text-strong font-semibold ${card.tagline ? 'mb-1' : 'mb-4'}`} style={{ fontSize: 18 }}>{card.name}</h3>
                {card.tagline && <p className="mb-4" style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>{card.tagline}</p>}

                <div className="flex items-end gap-1.5 mb-2 flex-wrap">
                  <span className="hero-display text-strong tabular-nums" style={{ fontSize: 34 }}>{card.price}</span>
                  {card.priceNote && <span className="mb-1.5" style={{ fontSize: 14, color: 'var(--text-faint)' }}>{card.priceNote}</span>}
                </div>

                {card.fee ? (
                  <div
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg mb-6 self-start"
                    style={{ background: 'var(--accent-dim)', border: '1px solid var(--accent-line)' }}
                  >
                    <span className="font-semibold" style={{ fontSize: 13, color: 'var(--accent-hi)' }}>{card.fee.value}</span>
                    <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{card.fee.suffix}</span>
                  </div>
                ) : (
                  <div className="mb-6" aria-hidden="true" />
                )}

                <a
                  href={card.cta.external ? card.cta.href : localeHref(card.cta.href, locale)}
                  {...(card.cta.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl font-semibold transition-[background-color,border-color,box-shadow] duration-150 mb-6"
                  style={
                    card.highlight
                      ? { background: 'var(--accent-solid)', color: 'var(--on-accent)', boxShadow: '0 0 0 1px var(--accent-ring)', fontSize: 14.5 }
                      : { background: 'var(--surface-hi)', border: '1px solid var(--border-hi)', color: 'var(--text)', fontSize: 14.5 }
                  }
                >
                  {card.cta.label}{arrow}
                </a>

                <ul className="flex flex-col gap-3 mt-auto">
                  {card.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <span className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: 'var(--accent-dim)' }}>
                        <Check size={11} color="var(--accent-hi)" strokeWidth={2.5} />
                      </span>
                      <span style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>{f}</span>
                    </li>
                  ))}
                </ul>

                {card.addOn && (
                  <div className="mt-6 pt-5" style={{ borderTop: '1px solid var(--border-hi)' }}>
                    <p className="text-strong font-semibold" style={{ fontSize: 15 }}>{card.addOn.title}</p>
                    <p className="mt-1 mb-3" style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>{card.addOn.tagline}</p>
                    <div className="flex items-end gap-1.5 mb-3 flex-wrap">
                      <span className="text-strong font-semibold tabular-nums" style={{ fontSize: 20 }}>{card.addOn.price}</span>
                      <span className="mb-0.5" style={{ fontSize: 13, color: 'var(--text-faint)' }}>{card.addOn.priceNote}</span>
                    </div>
                    <ul className="flex flex-col gap-2.5">
                      {card.addOn.features.map((f) => (
                        <li key={f} className="flex items-start gap-2.5">
                          <span className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: 'var(--accent-dim)' }}>
                            <Check size={11} color="var(--accent-hi)" strokeWidth={2.5} />
                          </span>
                          <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {copy.footnote && (
          <p className="text-center mt-8 text-muted" style={{ fontSize: 14.5 }}>
            {copy.footnote.text}{' '}
            <a href={localeHref(copy.footnote.href, locale)} className="text-accent-hi hover:text-strong underline underline-offset-2 transition-colors font-medium">
              {copy.footnote.linkLabel}
            </a>
          </p>
        )}
      </div>
    </section>
  )
}

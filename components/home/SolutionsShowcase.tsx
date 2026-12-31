import Link from 'next/link'
import { localeHref, type Locale } from '@/lib/i18n'
import { PLATFORM_SOLUTIONS } from '@/lib/platform/solutions'
import SolutionLogo from '@/components/ui/SolutionLogo'
import ProductShot from '@/components/product/ProductShot'
import { SOLUTION_SHOWCASE } from './solutionShowcase'

const COPY = {
  en: {
    eyebrow: 'Property management',
    title: 'One system for your whole operation',
    subtitle: 'Its own dashboard, pricing and sign-in.',
    explore: 'Explore the solution',
    pricing: 'See pricing',
  },
  ar: {
    eyebrow: 'إدارة العقارات',
    title: 'نظام واحد لكل عملياتك',
    subtitle: 'له لوحة تحكم وأسعار وتسجيل دخول خاص به.',
    explore: 'استكشف الحل',
    pricing: 'عرض الأسعار',
  },
} as const

const Check = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0 mt-0.5" aria-hidden="true">
    <path d="M3.5 8.5l3 3 6-7" stroke="var(--accent-hi)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

/**
 * The homepage's tour of property management (the solutions in
 * SOLUTION_SHOWCASE): a few words on one side and a real screen on the
 * other, leading to the solution's own page and pricing.
 */
export default function SolutionsShowcase({ locale }: { locale: Locale }) {
  const c = COPY[locale]
  return (
    <section id="solutions" className="section-y" style={{ background: 'var(--section-bg, var(--bg-alt))' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-14 lg:mb-20">
          <div className="flex justify-center mb-4"><span className="ui-chip">{c.eyebrow}</span></div>
          <h2 className="hero-display text-strong tracking-tight mb-4" style={{ fontSize: 'clamp(28px, 4vw, 44px)' }}>{c.title}</h2>
          <p className="text-muted leading-relaxed" style={{ fontSize: 17 }}>{c.subtitle}</p>
        </div>

        <div className="flex flex-col gap-20 lg:gap-28">
          {PLATFORM_SOLUTIONS.filter((s) => SOLUTION_SHOWCASE[s.key]).map((solution, i) => {
            const show = SOLUTION_SHOWCASE[solution.key]
            return (
              <article key={solution.key} className={`grid grid-cols-1 ${i % 2 ? 'lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]' : 'lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]'} gap-10 lg:gap-14 items-center`}>
                <div className={`min-w-0 ${i % 2 ? 'lg:order-2' : ''}`}>
                  <div className="flex mb-4"><span className="ui-chip inline-flex items-center gap-2"><SolutionLogo solution={solution} />{solution.name[locale]}</span></div>
                  <h3 className="hero-display text-strong tracking-tight mb-4" style={{ fontSize: 'clamp(24px, 3.2vw, 36px)' }}>
                    {show.title[locale]}
                  </h3>
                  <ul className="mb-8" style={{ borderTop: '1px solid var(--border)' }}>
                    {show.points.map((p) => (
                      <li key={p.en} className="flex gap-3 py-3 text-sm sm:text-[15px] text-soft" style={{ borderBottom: '1px solid var(--border)' }}>
                        <Check />
                        {p[locale]}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                    <Link
                      href={localeHref(solution.href, locale)}
                      prefetch={false}
                      className="ui-btn ui-btn-primary"
                    >
                      {c.explore}
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="rtl:-scale-x-100" aria-hidden="true">
                        <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </Link>
                    <Link href={localeHref(solution.pricingHref, locale)} prefetch={false} className="inline-flex items-center min-h-11 font-semibold text-soft hover:text-strong underline underline-offset-4 decoration-1" style={{ fontSize: 15 }}>
                      {c.pricing}
                    </Link>
                  </div>
                </div>
                <div className={`min-w-0 ${i % 2 ? 'lg:order-1' : ''}`}>
                  <ProductShot shot={show.shot} locale={locale} sizes="(min-width: 1024px) 640px, 92vw" />
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

import Link from 'next/link'
import { localeHref, type Locale } from '@/lib/i18n'
import { PLATFORM_SOLUTIONS } from '@/lib/platform/solutions'
import SolutionLogo from '@/components/ui/SolutionLogo'
import CenteredHero from '@/components/hero/CenteredHero'
import ProductShot from '@/components/product/ProductShot'
import { RIYADH } from '@/components/hero/photos'

const CONTENT = {
  en: {
    title: 'Software for property managers',
    accent: 'in Saudi Arabia',
    subtitle: 'Accez property management software for rentals, hotels and sales.',
    doorsLabel: 'Choose your solution',
  },
  ar: {
    title: 'برامج لمديري العقارات',
    accent: 'في السعودية',
    subtitle: 'أكسيز برنامج إدارة العقارات للإيجارات والفنادق والمبيعات.',
    doorsLabel: 'اختر الحل المناسب لك',
  },
} as const

/** What each door is called on the homepage (3eesh.life is named by what it is for). */
const DOOR_NAME: Record<string, Record<Locale, string>> = {
  '3eesh-life': { en: 'Service provider solution', ar: 'حل مقدّمي الخدمات' },
}

/** One door per solution (lib/platform/solutions.ts), equal weight. */
function SolutionDoors({ language }: { language: Locale }) {
  return (
    <nav aria-label={CONTENT[language].doorsLabel} className="w-full max-w-2xl">
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {PLATFORM_SOLUTIONS.map((s) => (
          <li key={s.key}>
            <Link
              href={localeHref(s.href, language)}
              prefetch={false}
              className="solution-door group flex h-full items-center rounded-[var(--radius-md)] px-5 py-4 text-start"
            >
              <span className="flex w-full items-center justify-between gap-3 font-semibold text-strong" style={{ fontSize: 16 }}>
                <span className="inline-flex items-center gap-2"><SolutionLogo solution={s} height={20} />{DOOR_NAME[s.key]?.[language] ?? s.name[language]}</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0 rtl:-scale-x-100 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

/** The homepage top: property management, a door into each solution, then the real property management dashboard. */
export default function Hero({ locale: language }: { locale: Locale }) {
  const t = CONTENT[language]
  return (
    <CenteredHero
      title={t.title}
      accent={t.accent}
      subtitle={t.subtitle}
      actions={<SolutionDoors language={language} />}
      media={<ProductShot shot="pmDashboard" locale={language} priority />}
      backdrop={RIYADH}
    />
  )
}

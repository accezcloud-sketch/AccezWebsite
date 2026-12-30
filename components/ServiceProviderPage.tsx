import type { Locale } from '@/lib/i18n'
import { PROVIDER_SIGN_UP } from '@/lib/links'
import CenteredHero from '@/components/hero/CenteredHero'
import HeroActions from '@/components/hero/HeroActions'
import PhotoCta from '@/components/hero/PhotoCta'
import { SHOPPING_CENTRE } from '@/components/hero/photos'
import Band from '@/components/ui/Band'
import SectionHeader from '@/components/SectionHeader'
import ProductShot from '@/components/product/ProductShot'
import FeatureSteps, { type FeatureStep } from '@/components/product/FeatureSteps'
import BookingWebsite from '@/components/solutions/BookingWebsite'
import FAQ from '@/components/FAQ'
import AgentVideo from '@/components/product/AgentVideo'
import Trust from '@/components/Trust'
import ProviderPricing from '@/components/ProviderPricing'
import AudienceLinks from '@/components/solutions/AudienceLinks'
import RelatedPosts from '@/components/blog/RelatedPosts'
import { solutionByKey, solutionSubject } from '@/lib/platform/solutions'
import SolutionLogo from '@/components/ui/SolutionLogo'

interface Area {
  id: 'bookings' | 'team'
  title: string
  subtitle: string
  steps: FeatureStep[]
}

const CONTENT = {
  en: {
    eyebrow: '3eesh.life',
    title: 'Your bookings, customers and team',
    accent: 'in one place',
    subtitle: '3eesh.life is the booking platform for businesses that take appointments.',
    ctaPrimary: 'Get started on 3eesh.life',
    ctaPricing: 'See pricing',
    areas: [
      {
        id: 'bookings', title: 'Bookings and customers', subtitle: 'Every appointment and every client, in one dashboard.',
        steps: [
          { title: 'Bookings', text: 'Accept, start and complete each booking, or mark a no-show', shot: 'spBookings' },
          { title: 'Calendar', text: 'Every booking of the day, one column per team member', shot: 'spCalendar' },
          { title: 'Customers', text: 'Visits, spend and last visit for every client', shot: 'spCustomers' },
        ],
      },
      {
        id: 'team', title: 'Your team and your rules', subtitle: 'Who works, when you are open, and how you get paid.',
        steps: [
          { title: 'Team', text: 'Add staff, each with a login, and assign the services each one gives', shot: 'spTeam' },
          { title: 'Business hours', text: 'Set your hours for each day, and add a second shift any day', shot: 'spHours' },
          { title: 'Policies', text: 'Your timezone and an upfront deposit', shot: 'spPolicies' },
          { title: 'Integrations', text: 'Tap, Stripe, analytics and SMS', shot: 'spIntegrations' },
        ],
      },
    ] satisfies Area[],
    stepsTitle: 'Live in three steps',
    steps: [
      { title: 'Create your account', text: 'Open your business account on 3eesh.life' },
      { title: 'Add your services', text: 'Prices, durations, hours and team' },
      { title: 'Take bookings', text: 'Every booking lands in your dashboard' },
    ],
    ctaTitle: 'Ready to take bookings?',
    ctaSubtitle: 'Open your 3eesh.life account and add your services.',
  },
  ar: {
    eyebrow: '3eesh.life',
    title: 'حجوزاتك وعملاؤك وفريقك',
    accent: 'في مكان واحد',
    subtitle: '3eesh.life منصة الحجز للأنشطة التي تعمل بالمواعيد.',
    ctaPrimary: 'ابدأ على 3eesh.life',
    ctaPricing: 'اطّلع على الأسعار',
    areas: [
      {
        id: 'bookings', title: 'الحجوزات والعملاء', subtitle: 'كل موعد وكل عميل في لوحة تحكم واحدة.',
        steps: [
          { title: 'الحجوزات', text: 'اقبل كل حجز وابدأه وأكمله، أو سجّل عدم الحضور', shot: 'spBookings' },
          { title: 'التقويم', text: 'كل حجوزات اليوم، عمود لكل عضو في الفريق', shot: 'spCalendar' },
          { title: 'العملاء', text: 'الزيارات والإنفاق وآخر زيارة لكل عميل', shot: 'spCustomers' },
        ],
      },
      {
        id: 'team', title: 'فريقك وقواعدك', subtitle: 'من يعمل، ومتى تفتح، وكيف تستلم مدفوعاتك.',
        steps: [
          { title: 'الفريق', text: 'أضف الموظفين، لكل منهم تسجيل دخول، وحدد الخدمات التي يقدمها كل منهم', shot: 'spTeam' },
          { title: 'ساعات العمل', text: 'حدّد ساعات كل يوم، وأضف فترة ثانية متى شئت', shot: 'spHours' },
          { title: 'السياسات', text: 'منطقتك الزمنية والعربون المسبق', shot: 'spPolicies' },
          { title: 'التكاملات', text: 'Tap وStripe والتحليلات والرسائل النصية', shot: 'spIntegrations' },
        ],
      },
    ] satisfies Area[],
    stepsTitle: 'ابدأ في ثلاث خطوات',
    steps: [
      { title: 'أنشئ حسابك', text: 'افتح حساب نشاطك على 3eesh.life' },
      { title: 'أضف خدماتك', text: 'الأسعار والمدد والساعات والفريق' },
      { title: 'استقبل الحجوزات', text: 'يصل كل حجز إلى لوحة التحكم' },
    ],
    ctaTitle: 'مستعد لاستقبال الحجوزات؟',
    ctaSubtitle: 'افتح حسابك على 3eesh.life وأضف خدماتك.',
  },
} as const

/**
 * /solutions/3eesh-life/: 3eesh.life, shown with
 * real screens. Each area is a few steps; choosing one shows its screen.
 */
export default function ServiceProviderPage({ locale }: { locale: Locale }) {
  const t = CONTENT[locale]

  return (
    <>
      <Band shade="base">
        <CenteredHero
          eyebrow={<><SolutionLogo solution={solutionByKey('3eesh-life')!} />{t.eyebrow}</>}
          title={t.title}
          accent={t.accent}
          subtitle={t.subtitle}
          actions={
            <HeroActions
              primary={{ label: t.ctaPrimary, href: PROVIDER_SIGN_UP, external: true }}
              secondary={{ label: t.ctaPricing, href: '#provider-pricing' }}
            />
          }
          media={<ProductShot shot="spDashboard" locale={locale} priority />}
          backdrop={SHOPPING_CENTRE}
        />
      </Band>

      <Band shade="alt"><AgentVideo agent="eesh" locale={locale} /></Band>

      {t.areas.map((area, i) => (
        <Band key={area.id} shade={i % 2 === 0 ? 'base' : 'alt'}>
          <section id={area.id} className="section-y" style={{ background: 'var(--section-bg, var(--bg))' }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
              <SectionHeader lead={area.title} subtitle={area.subtitle} />
              <FeatureSteps id={area.id} steps={[...area.steps]} locale={locale} flip={i % 2 === 1} />
            </div>
          </section>
        </Band>
      ))}

      <Band shade="base"><BookingWebsite solution="3eesh-life" locale={locale} /></Band>
      <Band shade="alt"><Trust locale={locale} solution="3eesh-life" /></Band>

      <AudienceLinks solution="3eesh-life" locale={locale} shade="base" />

      <Band shade="alt">
        <section className="section-y" style={{ background: 'var(--section-bg, var(--bg-alt))' }}>
          <div className="max-w-5xl mx-auto px-4">
            <SectionHeader lead={t.stepsTitle} />
            <ol className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {t.steps.map((step, i) => (
                <li key={step.title} className="flex flex-col gap-2 md:border-s md:ps-6" style={{ borderColor: 'var(--border)' }}>
                  <span className="text-sm font-medium tabular-nums" style={{ color: 'var(--accent-hi)' }}>{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-strong font-semibold" style={{ fontSize: 17 }}>{step.title}</span>
                  <span className="text-muted text-[15px] leading-relaxed">{step.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </Band>

      <Band shade="base"><ProviderPricing locale={locale} /></Band>
      <Band shade="alt"><FAQ solution="3eesh-life" /></Band>

      <PhotoCta
        title={t.ctaTitle}
        subtitle={t.ctaSubtitle}
        photo={SHOPPING_CENTRE}
        actions={<HeroActions primary={{ label: t.ctaPrimary, href: PROVIDER_SIGN_UP, external: true }} />}
      />
      <RelatedPosts about={solutionSubject(solutionByKey('3eesh-life')!)} audience="3eesh-life" locale={locale} />
    </>
  )
}

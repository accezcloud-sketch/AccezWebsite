import Band from '@/components/ui/Band'
import CenteredHero from '@/components/hero/CenteredHero'
import HeroActions from '@/components/hero/HeroActions'
import PhotoCta from '@/components/hero/PhotoCta'
import { RIYADH_CENTRE } from '@/components/hero/photos'
import SectionHeader from '@/components/SectionHeader'
import ProductShot from '@/components/product/ProductShot'
import FeatureSteps, { type FeatureStep } from '@/components/product/FeatureSteps'
import Pricing from '@/components/Pricing'
import RelatedPosts from '@/components/blog/RelatedPosts'
import { solutionByKey, solutionSubject } from '@/lib/platform/solutions'
import { MODULES_COPY } from '@/lib/content/modulesCopy'
import ModuleLinks from './ModuleLinks'
import AudienceLinks from './AudienceLinks'
import BookingWebsite from './BookingWebsite'
import FAQ from '@/components/FAQ'
import AgentVideo from '@/components/product/AgentVideo'
import { PORTAL_SIGN_UP } from '@/lib/links'
import { localeHref, type Locale } from '@/lib/i18n'

interface Area {
  /** Anchor on the page; the old /owners, /sales and /hotels pages redirect to these. */
  id: 'rentals' | 'sales' | 'billing'
  title: string
  subtitle: string
  steps: FeatureStep[]
}

const COPY = {
  en: {
    title: 'Run every property',
    accent: 'from one place',
    subtitle: 'Rentals, reservations, sales and billing in one system.',
    areas: [
      {
        id: 'rentals', title: 'Rentals and reservations', subtitle: 'From the property to the booking, in one place.',
        steps: [
          { title: 'Every property at a glance', text: 'Revenue, residents, units and work orders for each property', shot: 'pmProperty' },
          { title: 'Availability calendar', text: 'Sync channels, update prices in bulk, import and export', shot: 'pmCalendar' },
          { title: 'Reservations', text: 'Each stay with its timeline, payment and accepted policies', shot: 'pmReservation' },
          { title: 'Add-ons', text: 'Sell meals, cleaning and transport with stays', shot: 'pmAddons' },
        ],
      },
      {
        id: 'sales', title: 'Sales and projects', subtitle: 'Sale units, and each sale followed to the signed contract.',
        steps: [
          { title: 'Sale units', text: 'Every unit with its status, price and buyer', shot: 'pmSaleUnits' },
          { title: 'Sales path', text: 'Move each sale from new to contract signed', shot: 'pmSalesPath' },
          { title: 'All records', text: 'Every sale record in one sheet, with filters', shot: 'pmSalesRecords' },
          { title: 'Units map', text: 'Sale units on a map', shot: 'pmUnitsMap' },
        ],
      },
      {
        id: 'billing', title: 'Billing and operations', subtitle: 'Payments, integrations and messages.',
        steps: [
          { title: 'Billing and payments', text: 'Revenue, invoices and refunds, with the trend', shot: 'pmBilling' },
          { title: 'Integrations', text: 'Stripe, Tap, Google Analytics, Meta Pixel and SMS', shot: 'pmIntegrations' },
          { title: 'Email templates', text: 'Templates for confirmations, check-ins and cancellations', shot: 'pmEmails' },
        ],
      },
    ] satisfies Area[],
  },
  ar: {
    title: 'أدر كل عقار',
    accent: 'من مكان واحد',
    subtitle: 'الإيجارات والحجوزات والمبيعات والفوترة في نظام واحد.',
    areas: [
      {
        id: 'rentals', title: 'الإيجارات والحجوزات', subtitle: 'من العقار إلى الحجز، في مكان واحد.',
        steps: [
          { title: 'كل عقار في لمحة', text: 'الإيرادات والسكان والوحدات وأوامر العمل لكل عقار', shot: 'pmProperty' },
          { title: 'تقويم التوفر', text: 'زامن القنوات وحدّث الأسعار دفعة واحدة واستورد وصدّر', shot: 'pmCalendar' },
          { title: 'الحجوزات', text: 'كل إقامة مع جدولها الزمني ودفعها والسياسات المقبولة', shot: 'pmReservation' },
          { title: 'الإضافات', text: 'بِع الوجبات والتنظيف والنقل مع الإقامات', shot: 'pmAddons' },
        ],
      },
      {
        id: 'sales', title: 'المبيعات والمشاريع', subtitle: 'وحدات البيع، ومتابعة كل صفقة حتى توقيع العقد.',
        steps: [
          { title: 'وحدات البيع', text: 'كل وحدة مع حالتها وسعرها والمشتري', shot: 'pmSaleUnits' },
          { title: 'مسار المبيعات', text: 'انقل كل صفقة من جديدة إلى موقّعة', shot: 'pmSalesPath' },
          { title: 'كل السجلات', text: 'كل سجلات البيع في جدول واحد مع عوامل التصفية', shot: 'pmSalesRecords' },
          { title: 'خريطة الوحدات', text: 'وحدات البيع على الخريطة', shot: 'pmUnitsMap' },
        ],
      },
      {
        id: 'billing', title: 'الفوترة والعمليات', subtitle: 'المدفوعات والتكاملات والرسائل.',
        steps: [
          { title: 'الفوترة والمدفوعات', text: 'الإيرادات والفواتير والمبالغ المستردة مع اتجاهها', shot: 'pmBilling' },
          { title: 'التكاملات', text: 'Stripe وTap وGoogle Analytics وMeta Pixel والرسائل النصية', shot: 'pmIntegrations' },
          { title: 'قوالب البريد', text: 'قوالب للتأكيدات وتسجيل الوصول والإلغاء', shot: 'pmEmails' },
        ],
      },
    ] satisfies Area[],
  },
} as const

/** Closing call to action, over the page's photo. */
function ClosingCta({ locale }: { locale: Locale }) {
  const c = MODULES_COPY[locale]
  return (
    <PhotoCta
      title={c.ctaTitle}
      subtitle={c.ctaSub}
      photo={RIYADH_CENTRE}
      actions={
        <HeroActions
          primary={{ label: c.ctaPrimary, href: localeHref('/#contact', locale) }}
          secondary={{ label: c.ctaSecondary, href: PORTAL_SIGN_UP, external: true }}
        />
      }
    />
  )
}

/**
 * /solutions/property-managers/: the property management solution, shown
 * with real screens. Each area is a few steps told as a scroll story.
 */
export default function PropertyManagementPage({ locale }: { locale: Locale }) {
  const c = COPY[locale]
  const m = MODULES_COPY[locale]
  return (
    <>
      <Band shade="base">
        <CenteredHero
          title={c.title}
          accent={c.accent}
          subtitle={c.subtitle}
          actions={
            <HeroActions
              primary={{ label: m.ctaPrimary, href: localeHref('/#contact', locale) }}
              secondary={{ label: m.ctaSecondary, href: PORTAL_SIGN_UP, external: true }}
            />
          }
          media={<ProductShot shot="pmDashboard" locale={locale} priority />}
          backdrop={RIYADH_CENTRE}
        />
      </Band>

      <Band shade="alt"><AgentVideo agent="accez" locale={locale} /></Band>

      {c.areas.map((area, i) => (
        <Band key={area.id} shade={i % 2 === 0 ? 'base' : 'alt'}>
          <section id={area.id} className="section-y" style={{ background: 'var(--section-bg, var(--bg))' }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
              <SectionHeader lead={area.title} subtitle={area.subtitle} />
              <FeatureSteps id={area.id} steps={[...area.steps]} locale={locale} flip={i % 2 === 1} />
              <ModuleLinks solution="property-managers" area={area.id} locale={locale} />
            </div>
          </section>
        </Band>
      ))}

      <Band shade="alt"><BookingWebsite solution="property-managers" locale={locale} /></Band>
      <AudienceLinks solution="property-managers" locale={locale} shade="base" />
      <Band shade="alt"><Pricing locale={locale} /></Band>
      <Band shade="base"><FAQ solution="property-managers" /></Band>
      <ClosingCta locale={locale} />
      <RelatedPosts about={solutionSubject(solutionByKey('property-managers')!)} audience="property-managers" locale={locale} />
    </>
  )
}

import { CreditCard, ShieldCheck, MapPin, type LucideIcon } from 'lucide-react'
import ArabicEnglishIcon from '@/components/ui/ArabicEnglishIcon'
import BrandIcon, { type BrandKey } from '@/components/ui/BrandIcon'
import type { Locale } from '@/lib/i18n'

interface IntegrationGroup {
  label: string
  labelAr: string
  items: { name: string; brand: BrandKey }[]
}

type Solution = 'property-managers' | '3eesh-life'

// What each solution connects to (lib/platform/integrations.ts, owner-confirmed;
// Apple Pay and Google Pay appear on the property management payment screens
// when the device supports them). Nothing else: no VRBO, no "400+ channels",
// no messaging app integration. 3eesh.life has no booking channels or channel manager.
const STRIPE = { name: 'Stripe', brand: 'stripe' as const }
const TAP = { name: 'Tap Payments', brand: 'tap' as const }
const ANALYTICS: IntegrationGroup = {
  label: 'Analytics and marketing',
  labelAr: 'التحليلات والتسويق',
  items: [{ name: 'Google Analytics', brand: 'googleanalytics' }, { name: 'Meta Pixel', brand: 'meta' }],
}
const MESSAGING: IntegrationGroup = { label: 'Communications', labelAr: 'الاتصالات', items: [{ name: 'Twilio SMS', brand: 'sms' }] }

const INTEGRATIONS: Record<Solution, IntegrationGroup[]> = {
  'property-managers': [
    {
      label: 'Booking channels',
      labelAr: 'قنوات الحجز',
      items: [{ name: 'Airbnb', brand: 'airbnb' }, { name: 'Booking.com', brand: 'bookingdotcom' }, { name: 'Expedia', brand: 'expedia' }],
    },
    {
      label: 'Channel manager and calendars',
      labelAr: 'مدير القنوات والتقاويم',
      items: [{ name: 'RoomCloud', brand: 'roomcloud' }, { name: 'iCal sync', brand: 'ical' }],
    },
    {
      label: 'Payments',
      labelAr: 'المدفوعات',
      items: [STRIPE, TAP, { name: 'Apple Pay', brand: 'applepay' }, { name: 'Google Pay', brand: 'googlepay' }],
    },
    ANALYTICS,
    MESSAGING,
  ],
  '3eesh-life': [
    { label: 'Payments', labelAr: 'المدفوعات', items: [STRIPE, TAP] },
    ANALYTICS,
    MESSAGING,
  ],
}

interface TrustPoint {
  icon: LucideIcon | typeof ArabicEnglishIcon
  title: string
  titleAr: string
  desc: string
  descAr: string
}

const PM_POINTS: TrustPoint[] = [
  {
    icon: ArabicEnglishIcon,
    title: 'Arabic and English, native',
    titleAr: 'العربية والإنجليزية بشكل أصيل',
    desc: 'Every screen in both languages, right-to-left throughout, not a bolted-on translation',
    descAr: 'كل شاشة باللغتين، مع دعم كامل للكتابة من اليمين لليسار، وليست مجرد ترجمة مضافة.',
  },
  {
    icon: CreditCard,
    title: 'Card payments',
    titleAr: 'مدفوعات بالبطاقات',
    desc: 'Take bookings, add-ons and invoices through secure online card payments',
    descAr: 'استقبل مدفوعات الحجوزات والإضافات والفواتير عبر مدفوعات بطاقات آمنة عبر الإنترنت.',

  },
  {
    icon: ShieldCheck,
    title: 'Security built in',
    titleAr: 'أمان مدمج',
    desc: 'Encrypted credentials, token sessions, CSRF and rate-limit protection, and per-record access control',
    descAr: 'بيانات اعتماد مشفّرة، وجلسات موثّقة، وحماية من CSRF وتحديد المعدل، وتحكّم بالوصول على مستوى كل سجل.',
  },
  {
    icon: MapPin,
    title: 'Based in Riyadh',
    titleAr: 'مقرّنا في الرياض',
    desc: 'Cloud Valley LLC, Almalqa, Riyadh. Built for the Saudi market, in your timezone.',
    descAr: 'شركة كلاود فالي، الملقا، الرياض. مبنية للسوق السعودي، وبتوقيتك.',
  },
]

// 3eesh.life: the same points that are true of it (bookings and deposits, not invoices).
const SP_POINTS: TrustPoint[] = [
  PM_POINTS[0],
  {
    ...PM_POINTS[1],
    desc: 'Take bookings and deposits through secure online card payments',
    descAr: 'استقبل مدفوعات الحجوزات والعربون عبر مدفوعات بطاقات آمنة عبر الإنترنت.',
  },
  PM_POINTS[3],
]

const POINTS: Record<Solution, TrustPoint[]> = { 'property-managers': PM_POINTS, '3eesh-life': SP_POINTS }

const CONTENT = {
  en: {
    eyebrow: 'Integrations and trust',
    titleLead: 'Connected to the tools you use,',
    titleAccent: 'built in Riyadh',
    subtitle: {
      'property-managers': 'Booking channels, payments, analytics and SMS connect to Accez, and every screen works in Arabic and English.',
      '3eesh-life': 'Payments, analytics and SMS connect to 3eesh.life, and every screen works in Arabic and English.',
    },
    integrationsHeading: 'Works with',
  },
  ar: {
    eyebrow: 'التكاملات والثقة',
    titleLead: 'متصلة بأدواتك،',
    titleAccent: 'ومبنية في الرياض',
    subtitle: {
      'property-managers': 'قنوات الحجز والمدفوعات والتحليلات والرسائل النصية تتصل بأكسيز، وتعمل كل شاشاته بالعربية والإنجليزية.',
      '3eesh-life': 'المدفوعات والتحليلات والرسائل النصية تتصل بـ3eesh.life، وتعمل كل شاشاته بالعربية والإنجليزية.',
    },
    integrationsHeading: 'تعمل مع',
  },
} as const

/** Integrations (with their marks) and trust points for one solution: on the homepage and each solution's page. */
export default function Trust({ locale: language, solution = 'property-managers' }: { locale: Locale; solution?: Solution }) {
  const t = CONTENT[language]
  const groups = INTEGRATIONS[solution]
  const points = POINTS[solution]

  return (
    <section className="section-y" id="trust" style={{ background: 'var(--section-bg, var(--bg-alt))' }}>
      <div className="container mx-auto px-4">
        <div>
          <div className="text-center mb-12">
            <div className="flex justify-center mb-4"><span className="ui-chip">{t.eyebrow}</span></div>
            <h2
              className="hero-display text-strong text-center leading-tight tracking-tight"
              style={{ fontSize: 'clamp(28px, 4vw, 44px)' }}
            >
              {t.titleLead}{' '}
              <span className="grad-text">{t.titleAccent}</span>
            </h2>
            <p className="text-center max-w-2xl mx-auto mt-4 leading-relaxed" style={{ fontSize: 17, color: 'var(--text-muted)' }}>{t.subtitle[solution]}</p>
          </div>
        </div>

        {/* Integrations and trust points in one panel. */}
        <div>
          <div className="ui-card max-w-6xl mx-auto rounded-[var(--radius-lg)] p-5 sm:p-8">
            <p className="text-center text-xs font-medium mb-6 text-faint">{t.integrationsHeading}</p>
            <div className={`grid grid-cols-1 sm:grid-cols-2 ${groups.length > 3 ? 'lg:grid-cols-5' : 'lg:grid-cols-3'} gap-6 mb-8 sm:mb-10`}>
              {groups.map((group) => (
                <div key={group.label} className="flex flex-col items-center gap-3 text-center">
                  <p className="text-xs font-medium" style={{ color: 'var(--accent-hi)' }}>
                    {language === 'ar' ? group.labelAr : group.label}
                  </p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {group.items.map((item) => (
                      <span key={item.name} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[13px] font-medium text-strong" style={{ background: 'var(--surface-hi)', border: '1px solid var(--border)' }}>
                        <BrandIcon brand={item.brand} size={15} />
                        {item.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className={`grid grid-cols-1 sm:grid-cols-2 ${points.length > 3 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'} gap-4`}>
              {points.map((p) => {
                const Icon = p.icon
                return (
                  <div key={p.title} className="flex flex-col gap-3 rounded-[var(--radius-md)] p-5 h-full" style={{ background: 'var(--surface-hi)' }}>
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'var(--accent-dim)', border: '1px solid var(--accent-line)' }}>
                      <Icon size={20} color="var(--accent-hi)" strokeWidth={1.75} />
                    </div>
                    <h3 className="text-strong font-semibold leading-snug" style={{ fontSize: 15 }}>
                      {language === 'ar' ? p.titleAr : p.title}
                    </h3>
                    <p className="leading-relaxed text-muted" style={{ fontSize: 13 }}>
                      {language === 'ar' ? p.descAr : p.desc}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

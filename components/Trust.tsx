import { CreditCard, ShieldCheck, MapPin, type LucideIcon } from 'lucide-react'
import ArabicEnglishIcon from '@/components/ui/ArabicEnglishIcon'
import BrandIcon, { type BrandKey } from '@/components/ui/BrandIcon'
import type { Locale } from '@/lib/i18n'

interface IntegrationGroup {
  label: string
  labelAr: string
  desc: string
  descAr: string
  items: { name: string; brand: BrandKey }[]
}

type Solution = 'property-managers' | '3eesh-life'

// What each solution connects to (lib/platform/integrations.ts, owner-confirmed;
// Visa, Mastercard, Apple Pay and Tabby are the ways customers pay through
// Stripe or Tap, Apple Pay when their device supports it; owner-confirmed
// 31 Dec 2026: no Google Pay, Tabby added).
// Nothing else: no VRBO, no "400+ channels", no messaging app integration.
// 3eesh.life has no booking channels or channel manager.
const CARDS = [
  { name: 'Stripe', brand: 'stripe' as const },
  { name: 'Tap Payments', brand: 'tap' as const },
  { name: 'Visa', brand: 'visa' as const },
  { name: 'Mastercard', brand: 'mastercard' as const },
  { name: 'Apple Pay', brand: 'applepay' as const },
  { name: 'Tabby', brand: 'tabby' as const },
]
const ANALYTICS: IntegrationGroup = {
  label: 'Analytics and marketing',
  labelAr: 'التحليلات والتسويق',
  desc: 'Connect your own Google Analytics, Google Tag Manager and Meta Pixel to measure visits and bookings.',
  descAr: 'اربط حساباتك في Google Analytics وGoogle Tag Manager وMeta Pixel لقياس الزيارات والحجوزات.',
  items: [
    { name: 'Google Analytics', brand: 'googleanalytics' },
    { name: 'Tag Manager', brand: 'googletagmanager' },
    { name: 'Meta Pixel', brand: 'meta' },
  ],
}

// Wordmarks are wide and short, and RoomCloud's cloud is small in its square,
// so they are drawn larger to read at the same weight as the other marks.
const MARK_SIZE: Partial<Record<BrandKey, number>> = { visa: 54, applepay: 54, roomcloud: 48, tabby: 40 }

const INTEGRATIONS: Record<Solution, IntegrationGroup[]> = {
  'property-managers': [
    {
      label: 'Booking channels and calendars',
      labelAr: 'قنوات الحجز والتقاويم',
      desc: 'Sync availability with Airbnb, Booking.com and Expedia through RoomCloud with the channel manager add-on, or import any calendar by iCal link.',
      descAr: 'زامن التوفر مع Airbnb وBooking.com وExpedia عبر RoomCloud مع إضافة مدير القنوات، أو استورد أي تقويم برابط iCal.',
      items: [
        { name: 'Airbnb', brand: 'airbnb' },
        { name: 'Booking.com', brand: 'bookingdotcom' },
        { name: 'Expedia', brand: 'expedia' },
        { name: 'RoomCloud', brand: 'roomcloud' },
        { name: 'iCal', brand: 'ical' },
      ],
    },
    {
      label: 'Payments',
      labelAr: 'المدفوعات',
      desc: 'Guests and tenants pay online by card through Stripe or Tap, with Apple Pay when their device supports it, or in instalments with Tabby.',
      descAr: 'يدفع الضيوف والمستأجرون بالبطاقة عبر الإنترنت من خلال Stripe أو Tap، ومع Apple Pay عندما تدعمه أجهزتهم، أو بالتقسيط عبر Tabby.',
      items: CARDS,
    },
    ANALYTICS,
    {
      label: 'Messaging',
      labelAr: 'الرسائل',
      desc: 'Text guests and tenants through Twilio.',
      descAr: 'راسل الضيوف والمستأجرين برسائل نصية عبر Twilio.',
      items: [{ name: 'Twilio SMS', brand: 'sms' }],
    },
  ],
  '3eesh-life': [
    {
      label: 'Payments',
      labelAr: 'المدفوعات',
      desc: 'Customers pay online by card through Stripe or Tap, with Apple Pay when their device supports it, or in instalments with Tabby.',
      descAr: 'يدفع العملاء بالبطاقة عبر الإنترنت من خلال Stripe أو Tap، ومع Apple Pay عندما تدعمه أجهزتهم، أو بالتقسيط عبر Tabby.',
      items: CARDS,
    },
    ANALYTICS,
    {
      label: 'Messaging',
      labelAr: 'الرسائل',
      desc: 'Text your customers through Twilio.',
      descAr: 'راسل عملاءك برسائل نصية عبر Twilio.',
      items: [{ name: 'Twilio SMS', brand: 'sms' }],
    },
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
            <p className="text-xs font-medium mb-2 text-faint">{t.integrationsHeading}</p>
            <div className="mb-8 sm:mb-10">
              {groups.map((group) => (
                <div key={group.label} className="grid grid-cols-1 md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] gap-4 md:gap-10 py-6 md:py-7 border-b items-center" style={{ borderColor: 'var(--border)' }}>
                  <div>
                    <h3 className="text-strong font-semibold leading-snug" style={{ fontSize: 'clamp(17px, 1.6vw, 20px)' }}>
                      {language === 'ar' ? group.labelAr : group.label}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{language === 'ar' ? group.descAr : group.desc}</p>
                  </div>
                  <ul className="flex flex-wrap gap-3 sm:gap-4">
                    {group.items.map((item) => (
                      <li key={item.name} className="flex w-[68px] sm:w-[84px] flex-col items-center gap-2 text-center">
                        <span
                          className="flex h-[68px] w-[68px] sm:h-[84px] sm:w-[84px] items-center justify-center rounded-2xl"
                          style={{ background: 'var(--brand-tile-bg)', border: '1px solid var(--brand-tile-border)', boxShadow: 'var(--brand-tile-shadow)' }}
                          title={item.name}
                        >
                          <BrandIcon brand={item.brand} size={MARK_SIZE[item.brand] ?? 36} />
                        </span>
                        <span className="text-xs font-medium leading-tight text-soft">{item.name}</span>
                      </li>
                    ))}
                  </ul>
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

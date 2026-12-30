/**
 * The solutions Accez offers, as data.
 *
 * Accez is one platform with several solutions (today: property management
 * and 3eesh.life, the booking platform for service businesses). Everything that presents them reads
 * this list: the header menus, the homepage, the pricing pages, the legal
 * documents and the sign-in/sign-up links. Adding a solution means adding an
 * entry here (plus its pages, and its module and customer pages in
 * lib/platform/subpages.ts); nothing else has to know how many there are.
 */
import type { AudienceView } from '@/lib/legal/audience'
import { PORTAL_LOGIN, PORTAL_SIGN_UP, PROVIDER_LOGIN, PROVIDER_SIGN_UP } from '@/lib/links'

export interface Bilingual {
  en: string
  ar: string
}

/** The social networks the footer links to; WhatsApp is shared by every page. */
export type SocialNetwork = 'x' | 'facebook' | 'instagram' | 'linkedin' | 'youtube'

export interface SolutionBrand {
  /** The footer's line under the logo. */
  tagline: Bilingual
  /** The copyright holder in the footer's bottom line, e.g. "3eesh.life". */
  operator: Bilingual
  /** The line under it naming the company the product belongs to (as the Terms say). */
  companyInfo: Bilingual
  /** Its own accounts; a network left out falls back to the Accez account. */
  socials: Partial<Record<SocialNetwork, string>>
}

export interface PlatformSolution {
  /** URL-safe id, also used in pricing and legal routes. */
  key: string
  /** The solution's name, e.g. "Property management solution". */
  name: Bilingual
  /** Who it is for, used as the menu label, e.g. "For property managers". */
  audience: Bilingual
  /** The person's role, e.g. "Property manager". */
  role: Bilingual
  /** The solution's name in the Solutions and Pricing menus and the homepage doors: what it is for, not a brand. */
  menuName: Bilingual
  /** The person's role in the Sign up menu, e.g. "Service provider". */
  menuRole: Bilingual
  /** What they do once signed in. */
  roleSummary: Bilingual
  /** One-sentence description. */
  summary: Bilingual
  /** The solution's main page. */
  href: string
  /** That page's search title, without the " | Accez" suffix (title + suffix within 60 characters). */
  pageTitle: Bilingual
  /** That page's search description (about 140 to 155 characters). */
  pageDescription: Bilingual
  /** Its pricing page (route without locale). */
  pricingHref: string
  /** The pricing page's search description (about 140 to 155 characters). */
  pricingDescription: Bilingual
  /** One line for the pricing menu, e.g. what it costs. */
  pricingNote: Bilingual
  signUpUrl: string
  loginUrl: string
  /** The solution's own logo, shown small beside its name in a few places. */
  logo?: string
  /** The logo's width divided by its height, so it is drawn at its own shape. */
  logoAspect?: number
  /**
   * A solution with its own brand: on its pages (any address with its key in
   * it) the header shows its logo instead of the Accez mark, and the footer is
   * about it alone, with its own description, copyright line and social links.
   */
  brand?: SolutionBrand
  /** The main action for this audience, e.g. book a demo or create an account. */
  primaryAction: { label: Bilingual; href: string; external?: boolean }
  /** Which version of the legal documents applies (see lib/legal/audience.ts). */
  legalAudience: AudienceView
}

export const PLATFORM_SOLUTIONS: PlatformSolution[] = [
  {
    key: 'property-managers',
    name: { en: 'Property management solution', ar: 'حل إدارة العقارات' },
    audience: { en: 'For property managers', ar: 'لمديري العقارات' },
    role: { en: 'Property manager', ar: 'مدير العقارات' },
    menuName: { en: 'Property management solution', ar: 'حل إدارة العقارات' },
    menuRole: { en: 'Property manager', ar: 'مدير العقارات' },
    roleSummary: { en: 'Manage properties, bookings and owners', ar: 'إدارة العقارات والحجوزات والملاك' },
    summary: {
      en: 'Reservations and channels, leases and rent, work orders, owners and payouts, and sales in one system.',
      ar: 'الحجوزات والقنوات، والعقود والإيجارات، وأوامر العمل، والملاك والمدفوعات، والمبيعات في نظام واحد.',
    },
    href: '/solutions/property-managers',
    pageTitle: { en: 'Property management software for Saudi Arabia', ar: 'برنامج إدارة العقارات في السعودية' },
    pageDescription: {
      en: 'Property management software for Saudi Arabia: reservations with optional sync to Airbnb, Booking.com and Expedia, leases, rent, work orders, sales and payouts.',
      ar: 'برنامج إدارة العقارات في السعودية: حجوزات مع مزامنة اختيارية مع Airbnb وBooking.com وExpedia، وعقود الإيجار، والإيجارات، وأوامر العمل، والمبيعات، ومدفوعات الملاك.',
    },
    pricingHref: '/pricing/property-managers',
    pricingDescription: {
      en: 'Accez property management pricing: free to join, no plans and no unit limits, a 1% processing fee on bookings paid through Accez, and an optional channel manager add-on.',
      ar: 'أسعار أكسيز لإدارة العقارات: الانضمام مجاني، بلا باقات وبلا حدود على عدد الوحدات، ورسوم معالجة 1% على الحجوزات المدفوعة عبر أكسيز، وإضافة اختيارية لمدير القنوات.',
    },
    pricingNote: { en: 'Free to join, 1% processing fee', ar: 'انضمام مجاني، ورسوم معالجة 1%' },
    signUpUrl: PORTAL_SIGN_UP,
    loginUrl: PORTAL_LOGIN,
    logo: '/images/accez-logo.png',
    logoAspect: 112 / 116,
    legalAudience: 'pm',
    primaryAction: { label: { en: 'Book a demo', ar: 'اطلب عرضًا توضيحيًا' }, href: '/#contact' },
  },
  {
    key: '3eesh-life',
    name: { en: '3eesh.life', ar: '3eesh.life' },
    audience: { en: 'For 3eesh.life', ar: 'لـ3eesh.life' },
    role: { en: '3eesh.life', ar: '3eesh.life' },
    menuName: { en: 'Service provider solution', ar: 'حل مقدّمي الخدمات' },
    menuRole: { en: 'Service provider', ar: 'مقدّم خدمات' },
    roleSummary: { en: 'Bookings for service businesses', ar: 'حجوزات الأنشطة الخدمية' },
    summary: {
      en: 'List your business on the 3eesh.life marketplace, publish your services and prices, and take bookings from your own clients and new customers.',
      ar: 'أدرج نشاطك في سوق 3eesh.life، وانشر خدماتك وأسعارك، واستقبل الحجوزات من عملائك ومن عملاء جدد.',
    },
    href: '/solutions/3eesh-life',
    pageTitle: { en: '3eesh.life: booking software for service businesses', ar: '3eesh.life: برنامج حجوزات الأنشطة الخدمية' },
    pageDescription: {
      en: 'Take bookings, manage your team and customers, and list your business on the 3eesh.life marketplace. For any business that takes appointments.',
      ar: 'استقبل الحجوزات، وأدر فريقك وعملاءك، واعرض نشاطك في سوق 3eesh.life. لكل نشاط يعمل بالمواعيد.',
    },
    pricingHref: '/pricing/3eesh-life',
    pricingDescription: {
      en: '3eesh.life pricing: free to join, no monthly fee and no plans. A 1% processing fee on bookings made through 3eesh.life; payment provider fees are separate.',
      ar: 'أسعار 3eesh.life: الانضمام مجاني، بلا رسوم شهرية وبلا باقات. رسوم معالجة 1% على الحجوزات التي تتم عبر 3eesh.life، ورسوم مزوّد الدفع منفصلة.',
    },
    pricingNote: { en: '1% processing fee, no monthly fee', ar: 'رسوم معالجة 1%، بلا رسوم شهرية' },
    signUpUrl: PROVIDER_SIGN_UP,
    loginUrl: PROVIDER_LOGIN,
    logo: '/images/3eesh-logo.svg',
    logoAspect: 862 / 487,
    brand: {
      tagline: {
        en: '3eesh.life: bookings and a marketplace listing for service businesses in Saudi Arabia.',
        ar: '3eesh.life: حجوزات وصفحة في السوق للأنشطة الخدمية في السعودية.',
      },
      operator: { en: '3eesh.life', ar: '3eesh.life' },
      companyInfo: { en: '3eesh.life is a Cloud Valley LLC company', ar: '3eesh.life منتج تابع لشركة كلاود فالي' },
      socials: {
        x: 'https://x.com/3eeshlife',
        instagram: 'https://www.instagram.com/3eesh.life',
        youtube: 'https://www.youtube.com/@3eeshlife',
      },
    },
    legalAudience: 'sp',
    primaryAction: { label: { en: 'Get started on 3eesh.life', ar: 'ابدأ على 3eesh.life' }, href: PROVIDER_SIGN_UP, external: true },
  },
]

export function solutionByKey(key: string): PlatformSolution | undefined {
  return PLATFORM_SOLUTIONS.find((s) => s.key === key)
}

/**
 * The solution a page belongs to, from its path (/solutions/<key>/,
 * /pricing/<key>/, /terms/<key>/ ... in either language), or undefined.
 */
export function solutionForPath(pathname: string): PlatformSolution | undefined {
  const segments = pathname.split('/').filter(Boolean)
  return PLATFORM_SOLUTIONS.find((s) => segments.includes(s.key))
}

/** The solution whose own brand a page carries (header logo, footer), if any. */
export function brandedSolutionForPath(pathname: string): (PlatformSolution & { brand: SolutionBrand; logo: string }) | undefined {
  const s = solutionForPath(pathname)
  return s?.brand && s.logo ? (s as PlatformSolution & { brand: SolutionBrand; logo: string }) : undefined
}

export const pick = (b: Bilingual, locale: 'en' | 'ar') => b[locale]

/** What a solution is about, in the English words blog posts are matched on. */
export function solutionSubject(solution: PlatformSolution): string {
  return [solution.pageTitle.en, solution.pageDescription.en, solution.roleSummary.en].join('. ')
}

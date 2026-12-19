/**
 * Accez property management pricing copy, in both languages. Plain data for
 * the property management pricing section. Team decision, 18 Dec 2026: free
 * to join, no plans and no limits on properties or units, a platform fee on
 * each unit reservation and service booking paid through Accez (none on
 * Airbnb, Booking.com or Expedia reservations), and an optional channel
 * manager add-on (pricing spec v2, 19 Dec 2026).
 */
import type { Locale } from '@/lib/i18n'
import { PORTAL_SIGN_UP } from '@/lib/links'
import { CHANNEL_MANAGER_ADD_ON, PLATFORM_FEE, formatSar, type PricingCopy } from './pricing'

const ADD_ON = CHANNEL_MANAGER_ADD_ON

export const PM_PRICING_COPY: Record<Locale, PricingCopy> = {
  en: {
    eyebrow: 'Pricing',
    titleLead: 'Free to join,',
    titleAccent: `${PLATFORM_FEE} per booking`,
    subtitle: `No plans to buy and no limits on properties or units. Accez takes a ${PLATFORM_FEE} platform fee on each unit reservation and service booking paid through Accez; reservations from Airbnb, Booking.com or Expedia carry none. Prices include VAT where it applies. Payment processing fees are separate from the ${PLATFORM_FEE}.`,
    cards: [
      {
        name: 'Property management',
        tagline: 'Every module included, for a portfolio of any size.',
        price: 'Free',
        priceNote: 'to join',
        fee: { value: PLATFORM_FEE, suffix: 'of each booking paid through Accez' },
        cta: { label: 'Start free', href: PORTAL_SIGN_UP, external: true },
        highlight: true,
        features: [
          'Unlimited properties and units',
          'Reservations and stays',
          'Leases and rent',
          'Maintenance and work orders',
          'Billing, payments and owner payouts',
          'Sales and projects',
          'Team and messaging',
          `Payments through Stripe or Tap, with processing fees separate from the ${PLATFORM_FEE}`,
        ],
      },
      {
        name: 'Channel manager add-on',
        tagline: 'Optional. Sync your calendar with Airbnb, Booking.com and Expedia.',
        price: formatSar(ADD_ON.monthlySar, 'en'),
        priceNote: `/mo (USD ${ADD_ON.monthlyUsd})`,
        cta: { label: 'Get started', href: PORTAL_SIGN_UP, external: true },
        highlight: false,
        features: [
          'Connect the RoomCloud channel manager',
          'Availability, rates and reservations synced with Airbnb, Booking.com and Expedia',
          'VAT included where it applies, billed monthly, renews until you cancel',
        ],
      },
    ],
    footnote: { text: 'Running a large portfolio?', linkLabel: 'Book a demo', href: '/#contact' },
  },
  ar: {
    eyebrow: 'الأسعار',
    titleLead: 'الانضمام مجاني،',
    titleAccent: `و${PLATFORM_FEE} لكل حجز`,
    subtitle: `بلا باقات تشتريها، وبلا حدود على عدد العقارات أو الوحدات. تأخذ أكسيز رسوم منصة ${PLATFORM_FEE} على كل حجز وحدة وكل حجز خدمة يُدفع عبر أكسيز، ولا رسوم على الحجوزات القادمة من Airbnb أو Booking.com أو Expedia. الأسعار تشمل ضريبة القيمة المضافة حيثما تنطبق. ورسوم معالجة المدفوعات منفصلة عن رسوم ${PLATFORM_FEE}.`,
    cards: [
      {
        name: 'إدارة العقارات',
        tagline: 'كل الأقسام متاحة، لمحفظة بأي حجم.',
        price: 'مجانًا',
        priceNote: 'للانضمام',
        fee: { value: PLATFORM_FEE, suffix: 'من كل حجز مدفوع عبر أكسيز' },
        cta: { label: 'ابدأ مجانًا', href: PORTAL_SIGN_UP, external: true },
        highlight: true,
        features: [
          'عقارات ووحدات غير محدودة',
          'الحجوزات والإقامات',
          'العقود والإيجارات',
          'الصيانة وأوامر العمل',
          'الفوترة والمدفوعات ومستحقات الملاك',
          'المبيعات والمشاريع',
          'الفريق والرسائل',
          `المدفوعات عبر Stripe أو Tap، ورسوم معالجتها منفصلة عن رسوم ${PLATFORM_FEE}`,
        ],
      },
      {
        name: 'إضافة مدير القنوات',
        tagline: 'اختيارية. زامن تقويمك مع Airbnb وBooking.com وExpedia.',
        price: formatSar(ADD_ON.monthlySar, 'ar'),
        priceNote: `شهريًا (${ADD_ON.monthlyUsd} دولارًا أمريكيًا)`,
        cta: { label: 'ابدأ الآن', href: PORTAL_SIGN_UP, external: true },
        highlight: false,
        features: [
          'ربط مدير القنوات RoomCloud',
          'مزامنة التوفر والأسعار والحجوزات مع Airbnb وBooking.com وExpedia',
          'تشمل ضريبة القيمة المضافة حيثما تنطبق، وتُفوتر شهريًا وتتجدد حتى تلغيها',
        ],
      },
    ],
    footnote: { text: 'تدير محفظة كبيرة؟', linkLabel: 'اطلب عرضًا توضيحيًا', href: '/#contact' },
  },
}

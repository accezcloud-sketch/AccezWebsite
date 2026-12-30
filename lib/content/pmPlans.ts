/**
 * Accez property management pricing copy, in both languages. Plain data for
 * the property management pricing section. Team decision, 18 Dec 2026: free
 * to join, no plans and no limits on properties or units, a processing fee on
 * each unit reservation and service booking paid through Accez, and an
 * optional channel manager add-on (pricing spec v2, 19 Dec 2026; owner
 * ruling 20 Dec 2026: say nothing about OTA reservations and the fee).
 */
import type { Locale } from '@/lib/i18n'
import { PORTAL_SIGN_UP } from '@/lib/links'
import { CHANNEL_MANAGER_ADD_ON, PLATFORM_FEE, formatSar, type PricingCopy } from './pricing'

const ADD_ON = CHANNEL_MANAGER_ADD_ON

export const PM_PRICING_COPY: Record<Locale, PricingCopy> = {
  en: {
    eyebrow: 'Pricing',
    titleLead: 'Free to join,',
    titleAccent: `${PLATFORM_FEE} processing fee`,
    subtitle: `No plans to buy and no limits on properties or units. Accez takes a ${PLATFORM_FEE} processing fee on each unit reservation and service booking paid through Accez. Prices include VAT where it applies. Payment provider fees are separate from the ${PLATFORM_FEE}.`,
    cards: [
      {
        name: 'Property management',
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
          `Payments through Stripe or Tap, with payment provider fees separate from the ${PLATFORM_FEE}`,
        ],
        addOn: {
          title: 'Optional channel manager add-on',
          tagline: 'Sync your calendar with Airbnb, Booking.com and Expedia through RoomCloud.',
          price: formatSar(ADD_ON.monthlySar, 'en'),
          priceNote: `/mo (USD ${ADD_ON.monthlyUsd})`,
          features: [
            'Availability, rates and reservations synced with Airbnb, Booking.com and Expedia',
            'VAT included where it applies, billed monthly, renews until you cancel',
          ],
        },
      },
    ],
    footnote: { text: 'Running a large portfolio?', linkLabel: 'Book a demo', href: '/#contact' },
  },
  ar: {
    eyebrow: 'الأسعار',
    titleLead: 'الانضمام مجاني،',
    titleAccent: `ورسوم معالجة ${PLATFORM_FEE}`,
    subtitle: `بلا باقات تشتريها، وبلا حدود على عدد العقارات أو الوحدات. تأخذ أكسيز رسوم معالجة ${PLATFORM_FEE} على كل حجز وحدة وكل حجز خدمة يُدفع عبر أكسيز. الأسعار تشمل ضريبة القيمة المضافة حيثما تنطبق. ورسوم مزوّد الدفع منفصلة عن رسوم ${PLATFORM_FEE}.`,
    cards: [
      {
        name: 'إدارة العقارات',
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
        addOn: {
          title: 'إضافة مدير القنوات الاختيارية',
          tagline: 'زامن تقويمك مع Airbnb وBooking.com وExpedia عبر RoomCloud.',
          price: formatSar(ADD_ON.monthlySar, 'ar'),
          priceNote: `شهريًا (${ADD_ON.monthlyUsd} دولارًا أمريكيًا)`,
          features: [
            'مزامنة التوفر والأسعار والحجوزات مع Airbnb وBooking.com وExpedia',
            'تشمل ضريبة القيمة المضافة حيثما تنطبق، وتُفوتر شهريًا وتتجدد حتى تلغيها',
          ],
        },
      },
    ],
    footnote: { text: 'تدير محفظة كبيرة؟', linkLabel: 'اطلب عرضًا توضيحيًا', href: '/#contact' },
  },
}

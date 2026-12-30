/**
 * 3eesh.life pricing copy, in both languages. Plain data, shared by the
 * 3eesh.life page and its pricing page. Team decision, 18 Dec 2026: free to
 * join, no monthly fee, no plans, and a processing fee on each booking a
 * customer makes through 3eesh.life, whether they pay online or at the venue
 * (pricing spec v2, 19 Dec 2026).
 */
import type { Locale } from '@/lib/i18n'
import { PROVIDER_SIGN_UP } from '@/lib/links'
import { PLATFORM_FEE, type PricingCopy } from './pricing'

export const PROVIDER_PRICING_COPY: Record<Locale, PricingCopy> = {
  en: {
    eyebrow: '3eesh.life pricing',
    titleLead: 'Free to join,',
    titleAccent: `${PLATFORM_FEE} processing fee`,
    subtitle: `No monthly fee and no plans. 3eesh.life takes a ${PLATFORM_FEE} processing fee on each booking a customer makes through 3eesh.life, whether they pay online or at your venue. Prices include VAT where it applies. Payment provider fees are separate from the ${PLATFORM_FEE}.`,
    cards: [
      {
        name: '3eesh.life',
        tagline: 'Everything included, for a team of any size.',
        price: 'Free',
        priceNote: 'to join',
        fee: { value: PLATFORM_FEE, suffix: 'of each booking made through 3eesh.life' },
        cta: { label: 'Start free', href: PROVIDER_SIGN_UP, external: true },
        highlight: true,
        features: [
          'Public listing on the 3eesh.life marketplace',
          'Online booking and calendar',
          'Your own booking page',
          'Unlimited staff and services',
          'Promo codes, deals, gift cards and loyalty points',
          'Ratings and reviews',
          'Basic analytics',
          `Payments through Stripe or Tap, with payment provider fees separate from the ${PLATFORM_FEE}`,
        ],
      },
    ],
  },
  ar: {
    eyebrow: 'أسعار 3eesh.life',
    titleLead: 'الانضمام مجاني،',
    titleAccent: `ورسوم معالجة ${PLATFORM_FEE}`,
    subtitle: `بلا رسوم شهرية وبلا باقات. تأخذ 3eesh.life رسوم معالجة ${PLATFORM_FEE} على كل حجز يجريه العميل عبر 3eesh.life، سواء دفع عبر الإنترنت أو في مقر نشاطك. الأسعار تشمل ضريبة القيمة المضافة حيثما تنطبق. ورسوم مزوّد الدفع منفصلة عن رسوم ${PLATFORM_FEE}.`,
    cards: [
      {
        name: '3eesh.life',
        tagline: 'كل المزايا متاحة، لفريق بأي حجم.',
        price: 'مجانًا',
        priceNote: 'للانضمام',
        fee: { value: PLATFORM_FEE, suffix: 'من كل حجز عبر 3eesh.life' },
        cta: { label: 'ابدأ مجانًا', href: PROVIDER_SIGN_UP, external: true },
        highlight: true,
        features: [
          'صفحة عامة في سوق 3eesh.life',
          'الحجز عبر الإنترنت والتقويم',
          'صفحة حجز خاصة بك',
          'عدد غير محدود من الموظفين والخدمات',
          'أكواد الخصم والعروض وبطاقات الهدايا ونقاط الولاء',
          'التقييمات والمراجعات',
          'التحليلات الأساسية',
          `المدفوعات عبر Stripe أو Tap، ورسوم معالجتها منفصلة عن رسوم ${PLATFORM_FEE}`,
        ],
      },
    ],
  },
}

/**
 * 3eesh.life pricing copy, in both languages. Plain data, shared by the
 * 3eesh.life page and its pricing page. Team decision, 18 Dec 2026: free to
 * join, no monthly plans, and a platform fee on every booking, whether the
 * customer pays online or at the venue.
 */
import type { Locale } from '@/lib/i18n'
import { PROVIDER_SIGN_UP } from '@/lib/links'
import { PLATFORM_FEE, type PricingCopy } from './pricing'

export const PROVIDER_PRICING_COPY: Record<Locale, PricingCopy> = {
  en: {
    eyebrow: '3eesh.life pricing',
    titleLead: 'Free to join,',
    titleAccent: `${PLATFORM_FEE} per booking`,
    subtitle: `No monthly fee and no plans. 3eesh.life takes a ${PLATFORM_FEE} platform fee on each booking, whether your customer pays online or at your venue. Card processing is charged separately.`,
    cards: [
      {
        name: '3eesh.life',
        tagline: 'Everything included, for a team of any size.',
        price: 'Free',
        priceNote: 'to join',
        fee: { value: PLATFORM_FEE, suffix: 'of every booking' },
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
          'Card processing through Stripe or Tap, charged separately',
        ],
      },
    ],
  },
  ar: {
    eyebrow: 'أسعار 3eesh.life',
    titleLead: 'الانضمام مجاني،',
    titleAccent: `و${PLATFORM_FEE} لكل حجز`,
    subtitle: `بلا رسوم شهرية وبلا باقات. تأخذ 3eesh.life رسوم منصة ${PLATFORM_FEE} على كل حجز، سواء دفع عميلك عبر الإنترنت أو في مقر نشاطك. ومعالجة البطاقات تُحتسب بشكل منفصل.`,
    cards: [
      {
        name: '3eesh.life',
        tagline: 'كل المزايا متاحة، لفريق بأي حجم.',
        price: 'مجانًا',
        priceNote: 'للانضمام',
        fee: { value: PLATFORM_FEE, suffix: 'من كل حجز' },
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
          'معالجة البطاقات عبر Stripe أو Tap، وتُحتسب بشكل منفصل',
        ],
      },
    ],
  },
}

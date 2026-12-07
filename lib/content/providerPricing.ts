/**
 * Copy for the 3eesh.life plans,
 * in both languages. Plain data, shared by the 3eesh.life page and the
 * Pricing page. Plans confirmed by the owner's team, 26 Nov 2026: Free and
 * Growth only; the fee applies once, to a new client's first booking through
 * the 3eesh.life marketplace, never to direct or later bookings.
 */
export const PROVIDER_PRICING_COPY = {
  en: {
    pricingEyebrow: '3eesh.life pricing',
    pricingTitleLead: 'Plans for',
    pricingTitleAccent: 'salons, barbers and spas',
    pricingSubtitle:
      'Start free with up to 10 staff, with no per seat fees. 3eesh.life plans are separate from Accez property management plans.',
    perMonth: '/mo',
    mostPopular: 'Recommended',
    feeSuffix: "on a new client's first marketplace booking",
    plans: [
      {
        name: 'Free',
        price: 'Free',
        platformFee: '5%',
        tagline: 'Get listed and start taking bookings.',
        cta: 'Start free',
        highlight: false,
        features: [
          'Up to 10 staff members',
          'Up to 20 services',
          'Public listing on the 3eesh.life marketplace',
          'Online booking and calendar',
          'Ratings and reviews',
          'Direct bookings: no fee',
          'Card processing through Stripe or Tap, charged separately',
        ],
      },
      {
        name: 'Growth',
        price: 'SAR 185',
        platformFee: '3.5%',
        tagline: 'For growing teams.',
        cta: 'Choose Growth',
        highlight: true,
        features: [
          'Everything in Free',
          'Unlimited staff and services',
          'Promo codes',
          'Priority listing in the marketplace',
          'Basic analytics',
          'Direct bookings: no fee',
          'Card processing through Stripe or Tap, charged separately',
        ],
      },
    ],
  },
  ar: {
    pricingEyebrow: 'أسعار 3eesh.life',
    pricingTitleLead: 'خطط',
    pricingTitleAccent: 'للصالونات والحلاقين والسبا',
    pricingSubtitle:
      'ابدأ مجانًا مع ما يصل إلى 10 موظفين، بلا رسوم لكل موظف. خطط 3eesh.life منفصلة عن خطط إدارة العقارات في أكسيز.',
    perMonth: '/شهريًا',
    mostPopular: 'موصى بها',
    feeSuffix: 'على أول حجز لعميل جديد من السوق',
    plans: [
      {
        name: 'المجانية',
        price: 'مجانًا',
        platformFee: '5%',
        tagline: 'احصل على صفحتك وابدأ باستقبال الحجوزات.',
        cta: 'ابدأ مجانًا',
        highlight: false,
        features: [
          'حتى 10 موظفين',
          'حتى 20 خدمة',
          'صفحة عامة في سوق 3eesh.life',
          'الحجز عبر الإنترنت والتقويم',
          'التقييمات والمراجعات',
          'الحجوزات المباشرة: بلا رسوم',
          'معالجة البطاقات عبر Stripe أو Tap، وتُحتسب بشكل منفصل',
        ],
      },
      {
        name: 'النمو',
        price: '185 ريال',
        platformFee: '3.5%',
        tagline: 'للفرق التي تنمو.',
        cta: 'اختر النمو',
        highlight: true,
        features: [
          'كل ما في الخطة المجانية',
          'عدد غير محدود من الموظفين والخدمات',
          'أكواد الخصم',
          'الأولوية في الظهور بالسوق',
          'التحليلات الأساسية',
          'الحجوزات المباشرة: بلا رسوم',
          'معالجة البطاقات عبر Stripe أو Tap، وتُحتسب بشكل منفصل',
        ],
      },
    ],
  },
} as const

/** Monthly 3eesh.life plan prices in SAR, read from the plans copy ("Free" is 0). */
export function providerPlanPrices(): number[] {
  return PROVIDER_PRICING_COPY.en.plans.map((plan) => Number(plan.price.match(/\d+/)?.[0] ?? 0))
}

/**
 * Copy for the 3eesh.life plans (formerly the Accez service provider plans),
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
      'Start free with up to 10 staff. No per seat fees and no fee on bookings you take directly. 3eesh.life plans are separate from Accez property management plans.',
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
          'Public listing on the 3eesh.life marketplace',
          'Online booking and calendar',
          'Up to 10 staff members',
          'Up to 20 services',
          'Ratings and reviews',
        ],
      },
      {
        name: 'Growth',
        price: 'SAR 185',
        platformFee: '3.5%',
        tagline: 'Unlimited staff and services.',
        cta: 'Choose Growth',
        highlight: true,
        features: [
          'Everything in Free',
          'Unlimited staff and services',
          'Promo codes',
          'Priority listing in the marketplace',
          'Basic analytics',
        ],
      },
    ],
    pricingNote:
      "Direct bookings carry no platform fee. The fee applies once, to a new client's first booking through the 3eesh.life marketplace. Card processing through Tap is separate.",
  },
  ar: {
    pricingEyebrow: 'أسعار 3eesh.life',
    pricingTitleLead: 'خطط',
    pricingTitleAccent: 'للصالونات والحلاقين والسبا',
    pricingSubtitle:
      'ابدأ مجانًا مع ما يصل إلى 10 موظفين. بلا رسوم لكل موظف وبلا رسوم على الحجوزات التي تستقبلها مباشرة. خطط 3eesh.life منفصلة عن خطط إدارة العقارات في أكسيز.',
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
          'صفحة عامة في سوق 3eesh.life',
          'الحجز عبر الإنترنت والتقويم',
          'حتى 10 موظفين',
          'حتى 20 خدمة',
          'التقييمات والمراجعات',
        ],
      },
      {
        name: 'النمو',
        price: '185 ريال',
        platformFee: '3.5%',
        tagline: 'موظفون وخدمات بلا حدود.',
        cta: 'اختر النمو',
        highlight: true,
        features: [
          'كل ما في الخطة المجانية',
          'عدد غير محدود من الموظفين والخدمات',
          'أكواد الخصم',
          'الأولوية في الظهور بالسوق',
          'التحليلات الأساسية',
        ],
      },
    ],
    pricingNote:
      'لا رسوم منصة على الحجوزات المباشرة. تُطبق الرسوم مرة واحدة على أول حجز لعميل جديد عبر سوق 3eesh.life. ومعالجة البطاقات عبر Tap منفصلة.',
  },
} as const

/** Monthly 3eesh.life plan prices in SAR, read from the plans copy ("Free" is 0). */
export function providerPlanPrices(): number[] {
  return PROVIDER_PRICING_COPY.en.plans.map((plan) => Number(plan.price.match(/\d+/)?.[0] ?? 0))
}

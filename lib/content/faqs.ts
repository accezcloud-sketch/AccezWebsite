/**
 * The site's frequently asked questions, in both languages, as plain data.
 *
 * The FAQ section (homepage and /faq) shows all of them with category
 * filters; the pricing pages show the pricing and billing ones. Keeping the
 * data out of the client component lets server-rendered pages reuse it
 * without shipping it as JavaScript.
 */
import type { Locale } from '@/lib/i18n'
import { CHANNEL_MANAGER_ADD_ON, PLATFORM_FEE, formatSar } from './pricing'

// Prices and fees in the answers come from the pricing data, so they always match the pricing pages.
const FEE = PLATFORM_FEE
const ADD_ON_EN = `${formatSar(CHANNEL_MANAGER_ADD_ON.monthlySar, 'en')} a month (USD ${CHANNEL_MANAGER_ADD_ON.monthlyUsd})`
const ADD_ON_AR = `${formatSar(CHANNEL_MANAGER_ADD_ON.monthlySar, 'ar')} شهريًا (${CHANNEL_MANAGER_ADD_ON.monthlyUsd} دولارًا أمريكيًا)`

export type FaqCategory =
  | 'gettingStarted'
  | 'channelsIntegrations'
  | 'pricingBilling'
  | 'serviceMarketplace'
  | 'securityData'

export interface FaqItem {
  category: FaqCategory
  /** Set when the answer is about one solution only, so that solution's pricing page shows it and the other's does not. */
  solution?: 'property-managers' | '3eesh-life'
  question: string
  questionAr: string
  answer: string
  answerAr: string
}

export const FAQS: FaqItem[] = [
  {
    category: 'gettingStarted',
    question: 'What is Accez.cloud and how does it work?',
    questionAr: 'ما هو Accez.cloud وكيف يعمل؟',
    answer:
      'Accez.cloud is one platform with two solutions. Property management runs the whole operation for property managers, landlords and serviced apartment operators: reservations with optional sync to Airbnb, Booking.com and Expedia, rent, work orders, owners and payouts, and sales. 3eesh.life lets service businesses list their business and take bookings from their own clients and new customers. The two solutions are separate account types.',
    answerAr:
      'Accez.cloud منصة واحدة بحلّين. إدارة العقارات تدير العملية بالكامل لمديري العقارات والملاك ومشغّلي الشقق المخدومة: حجوزات مع مزامنة اختيارية مع Airbnb وBooking.com وExpedia، والإيجارات، وأوامر العمل، والملاك والمدفوعات، والمبيعات. و3eesh.life تتيح للأنشطة الخدمية إدراج نشاطها واستقبال الحجوزات من عملائها ومن عملاء جدد. والحلّان نوعا حساب منفصلان.',
  },
  {
    category: 'pricingBilling',
    solution: 'property-managers',
    question: 'How much does Accez property management cost?',
    questionAr: 'كم تكلفة أكسيز لإدارة العقارات؟',
    answer:
      `Accez property management is free to join, with no plans to buy and no limits on properties or units. It takes a ${FEE} platform fee on each unit reservation and service booking paid through Accez. Reservations from Airbnb, Booking.com or Expedia carry no Accez platform fee, because those channels collect the payment. The optional channel manager add-on costs ${ADD_ON_EN}. Prices include VAT where it applies. The ${FEE} platform fee is separate from any payment processing fees that apply. Processing fees depend on the provider (Stripe or Tap), the payment method and the merchant agreement.`,
    answerAr:
      `الانضمام إلى أكسيز لإدارة العقارات مجاني، بلا باقات تشتريها وبلا حدود على عدد العقارات أو الوحدات. وتأخذ أكسيز رسوم منصة ${FEE} على كل حجز وحدة وكل حجز خدمة يُدفع عبر أكسيز. ولا تُحتسب رسوم منصة أكسيز على الحجوزات القادمة من Airbnb أو Booking.com أو Expedia، لأن هذه القنوات هي التي تحصّل الدفع. وتكلفة إضافة مدير القنوات الاختيارية ${ADD_ON_AR}. الأسعار تشمل ضريبة القيمة المضافة حيثما تنطبق. ورسوم المنصة ${FEE} منفصلة عن أي رسوم لمعالجة المدفوعات قد تنطبق، وتعتمد رسوم المعالجة على مزوّد الدفع (Stripe أو Tap) وطريقة الدفع واتفاقية التاجر.`,
  },
  {
    category: 'pricingBilling',
    solution: 'property-managers',
    question: `How is the ${FEE} platform fee worked out on Accez property management?`,
    questionAr: `كيف تُحتسب رسوم المنصة ${FEE} في أكسيز لإدارة العقارات؟`,
    answer:
      `It is ${FEE} of the amount paid through Accez for the unit reservation or service booking. For example, a SAR 200 booking paid online carries a SAR 6 platform fee, deducted from your payout. If you then refund SAR 100 of that booking to the customer, the fee drops to SAR 3. Reservations from Airbnb, Booking.com or Expedia carry no Accez platform fee.`,
    answerAr:
      `هي ${FEE} من المبلغ المدفوع عبر أكسيز لحجز الوحدة أو حجز الخدمة. مثلًا، حجز بقيمة 200 ريال مدفوع عبر الإنترنت تُحتسب عليه رسوم منصة 6 ريالات، تُقتطع من مستحقاتك. وإذا رددت بعد ذلك 100 ريال من قيمة الحجز للعميل، تنخفض الرسوم إلى 3 ريالات. ولا تُحتسب رسوم منصة أكسيز على الحجوزات القادمة من Airbnb أو Booking.com أو Expedia.`,
  },
  {
    category: 'pricingBilling',
    solution: 'property-managers',
    question: 'What happens to the Accez property management platform fee on refunds, cancellations and no shows?',
    questionAr: 'ماذا يحدث لرسوم منصة أكسيز لإدارة العقارات عند الاسترداد أو الإلغاء أو عدم الحضور؟',
    answer:
      `The platform fee follows the money you keep. If you refund a customer in full, the platform fee on that booking is reversed in full; a partial refund reduces it in proportion. A cancellation or no show where you keep nothing carries no platform fee. If you keep a deposit or a cancellation or no show charge, the fee is ${FEE} of the amount you keep. Processing fees on refunds follow the payment provider's own rules.`,
    answerAr:
      `تتبع رسوم المنصة المبلغ الذي تحتفظ به. فإذا رددت للعميل المبلغ كاملًا أُلغيت رسوم المنصة على ذلك الحجز بالكامل، والاسترداد الجزئي يخفضها بالنسبة نفسها. ولا رسوم منصة على الإلغاء أو عدم الحضور إذا لم تحتفظ بأي مبلغ. وإذا احتفظت بعربون أو برسوم إلغاء أو عدم حضور، فالرسوم ${FEE} من المبلغ الذي تحتفظ به. أما رسوم المعالجة على المبالغ المستردة فتخضع لقواعد مزوّد الدفع نفسه.`,
  },
  {
    category: 'pricingBilling',
    solution: '3eesh-life',
    question: 'How much does 3eesh.life cost?',
    questionAr: 'كم تكلفة 3eesh.life؟',
    answer:
      `3eesh.life is free to join, with no monthly fee and no plans. It takes a ${FEE} platform fee on each booking a customer makes through 3eesh.life (the marketplace or your own 3eesh.life booking page), whether they pay online or at your venue. Prices include VAT where it applies. The ${FEE} platform fee is separate from any payment processing fees that apply. Processing fees depend on the provider (Stripe or Tap), the payment method and the merchant agreement.`,
    answerAr:
      `الانضمام إلى 3eesh.life مجاني، بلا رسوم شهرية وبلا باقات. وتأخذ 3eesh.life رسوم منصة ${FEE} على كل حجز يجريه العميل عبر 3eesh.life (السوق أو صفحة الحجز الخاصة بك على 3eesh.life)، سواء دفع عبر الإنترنت أو في مقر نشاطك. الأسعار تشمل ضريبة القيمة المضافة حيثما تنطبق. ورسوم المنصة ${FEE} منفصلة عن أي رسوم لمعالجة المدفوعات قد تنطبق، وتعتمد رسوم المعالجة على مزوّد الدفع (Stripe أو Tap) وطريقة الدفع واتفاقية التاجر.`,
  },
  {
    category: 'pricingBilling',
    solution: '3eesh-life',
    question: 'Do I pay the platform fee on bookings paid at my venue?',
    questionAr: 'هل أدفع رسوم المنصة على الحجوزات المدفوعة في مقر نشاطي؟',
    answer:
      `Yes. The ${FEE} applies to each booking a customer makes through 3eesh.life, whether they pay online or at your venue. For a booking paid at your venue, the fee is billed to you later, so you keep a card or bank account on file, or sign an agreement to be invoiced. Bookings you add yourself, such as a phone or walk-in booking entered in your calendar, carry no platform fee unless the customer pays for them through the platform.`,
    answerAr:
      `نعم. تنطبق رسوم ${FEE} على كل حجز يجريه العميل عبر 3eesh.life، سواء دفع عبر الإنترنت أو في مقر نشاطك. وللحجز المدفوع في مقر نشاطك تُفوتر الرسوم عليك لاحقًا، لذا تحتفظ ببطاقة أو حساب بنكي في حسابك، أو توقّع اتفاقية للفوترة. أما الحجوزات التي تضيفها بنفسك، مثل حجز هاتفي أو حجز حضوري تدخله في تقويمك، فلا تُحتسب عليها رسوم منصة، إلا إذا دفع العميل قيمتها عبر المنصة.`,
  },
  {
    category: 'pricingBilling',
    solution: '3eesh-life',
    question: `How is the ${FEE} platform fee worked out on 3eesh.life?`,
    questionAr: `كيف تُحتسب رسوم المنصة ${FEE} في 3eesh.life؟`,
    answer:
      `It is ${FEE} of what the customer pays for the booking; tips are not included and pass to you in full. For example, a SAR 200 booking paid online carries a SAR 6 platform fee, deducted from your payout. The same SAR 200 booking paid at your venue carries the same SAR 6, billed to you later. If you then refund SAR 100 of that booking to the customer, the fee drops to SAR 3.`,
    answerAr:
      `هي ${FEE} مما يدفعه العميل مقابل الحجز، ولا تشمل الإكراميات التي تصلك كاملة. مثلًا، حجز بقيمة 200 ريال مدفوع عبر الإنترنت تُحتسب عليه رسوم منصة 6 ريالات، تُقتطع من مستحقاتك. والحجز نفسه بقيمة 200 ريال إذا دُفع في مقر نشاطك تُحتسب عليه الرسوم نفسها، 6 ريالات، تُفوتر عليك لاحقًا. وإذا رددت بعد ذلك 100 ريال من قيمة الحجز للعميل، تنخفض الرسوم إلى 3 ريالات.`,
  },
  {
    category: 'pricingBilling',
    solution: '3eesh-life',
    question: 'What happens to the 3eesh.life platform fee on refunds, cancellations and no shows?',
    questionAr: 'ماذا يحدث لرسوم منصة 3eesh.life عند الاسترداد أو الإلغاء أو عدم الحضور؟',
    answer:
      `The platform fee follows the money you keep. If you refund a customer in full, the platform fee on that booking is reversed in full; a partial refund reduces it in proportion. A cancellation or no show where you keep nothing carries no platform fee. If you keep a deposit or a cancellation or no show charge, the fee is ${FEE} of the amount you keep. Processing fees on refunds follow the payment provider's own rules.`,
    answerAr:
      `تتبع رسوم المنصة المبلغ الذي تحتفظ به. فإذا رددت للعميل المبلغ كاملًا أُلغيت رسوم المنصة على ذلك الحجز بالكامل، والاسترداد الجزئي يخفضها بالنسبة نفسها. ولا رسوم منصة على الإلغاء أو عدم الحضور إذا لم تحتفظ بأي مبلغ. وإذا احتفظت بعربون أو برسوم إلغاء أو عدم حضور، فالرسوم ${FEE} من المبلغ الذي تحتفظ به. أما رسوم المعالجة على المبالغ المستردة فتخضع لقواعد مزوّد الدفع نفسه.`,
  },
  {
    category: 'channelsIntegrations',
    question: 'Which booking platforms does Accez.cloud integrate with?',
    questionAr: 'ما هي منصات الحجز التي يتكامل معها Accez.cloud؟',
    answer:
      `Accez property management syncs with Airbnb, Booking.com and Expedia through the RoomCloud channel manager, an optional add-on at ${ADD_ON_EN}. You manage all your bookings from one dashboard.`,
    answerAr:
      `تتزامن أكسيز لإدارة العقارات مع Airbnb وBooking.com وExpedia عبر مدير القنوات RoomCloud، وهو إضافة اختيارية بـ ${ADD_ON_AR}. تدير جميع حجوزاتك من لوحة تحكم واحدة.`,
  },
  {
    category: 'serviceMarketplace',
    question: 'Who can join 3eesh.life?',
    questionAr: 'من يمكنه الانضمام إلى 3eesh.life؟',
    answer:
      'Any business that provides services and takes appointments can list on the 3eesh.life marketplace. A 3eesh.life business account is completely separate from an Accez property manager account.',
    answerAr:
      'أي نشاط خدمي يعمل بالمواعيد يمكنه الظهور في سوق 3eesh.life. وحساب النشاط على 3eesh.life مستقل تمامًا عن حساب مدير العقارات في أكسيز.',
  },
  {
    category: 'serviceMarketplace',
    question: 'How do I register my business on 3eesh.life?',
    questionAr: 'كيف أسجل نشاطي على 3eesh.life؟',
    answer:
      'Create your business account on the 3eesh.life partner portal at partners.3eesh.life/sp/signup, then build your listing with your photos, category, location, opening hours and priced services.',
    answerAr:
      'أنشئ حساب نشاطك في بوابة شركاء 3eesh.life على partners.3eesh.life/sp/signup، ثم جهّز صفحتك بالصور والفئة والموقع وساعات العمل والخدمات المسعّرة.',
  },
  {
    category: 'serviceMarketplace',
    question: 'How do customers find and book me?',
    questionAr: 'كيف يجدني العملاء ويحجزون خدماتي؟',
    answer:
      'Your business gets its own public listing on the 3eesh.life marketplace. Customers browse by category, search by name, or find you on the map. They see your service list with durations and prices in SAR, book inside your opening hours, and can leave a rating and review afterwards.',
    answerAr:
      'يحصل نشاطك على صفحة عامة خاصة به في سوق 3eesh.life. يتصفح العملاء حسب الفئة، أو يبحثون بالاسم، أو يجدونك على الخريطة. يرون قائمة خدماتك بمددها وأسعارها بالريال، ويحجزون ضمن ساعات عملك، ويمكنهم ترك تقييم ومراجعة بعد ذلك.',
  },
  {
    category: 'securityData',
    question: 'Is my property and tenant data secure?',
    questionAr: 'هل بيانات عقاري والمستأجرين آمنة؟',
    answer:
      'We protect it with encryption in transit, passwords stored using one-way hashing, and role-based access, so each person sees only what their role requires. Each business keeps its data separate from every other business on the platform, and accounts are protected with verification codes, optional two-factor authentication and a lockout after repeated failed sign-ins. Our Privacy Policy explains how personal data is handled under the Saudi Personal Data Protection Law.',
    answerAr:
      'نحميها بتشفير البيانات أثناء النقل، وتخزين كلمات المرور بتجزئة أحادية الاتجاه، وضوابط وصول قائمة على الأدوار بحيث لا يرى كل شخص إلا ما يقتضيه دوره. وتُفصل بيانات كل منشأة عن غيرها داخل المنصة، وتُحمى الحسابات برموز تحقق ومصادقة ثنائية اختيارية وإيقاف مؤقت بعد محاولات دخول فاشلة متكررة. وتوضح سياسة الخصوصية كيف نتعامل مع البيانات الشخصية وفق نظام حماية البيانات الشخصية السعودي.',
  },
  {
    category: 'pricingBilling',
    solution: 'property-managers',
    question: 'What happens if I cancel the channel manager add-on?',
    questionAr: 'ماذا يحدث إذا ألغيت إضافة مدير القنوات؟',
    answer:
      'The add-on stays active until the end of the month you have already paid for, and then it does not renew. The property management Refund & Cancellation Policy explains which fees can be refunded.',
    answerAr:
      'تبقى الإضافة نشطة حتى نهاية الشهر المدفوع مسبقًا، ولا تتجدد بعده. وتوضح سياسة الاسترداد والإلغاء الخاصة بإدارة العقارات أي رسوم يمكن استردادها.',
  },
]

export const CATEGORY_KEYS: FaqCategory[] = [
  'gettingStarted',
  'channelsIntegrations',
  'pricingBilling',
  'serviceMarketplace',
  'securityData',
]

/** The questions in one category, in their FAQ order. */
export function faqsInCategory(category: FaqCategory): FaqItem[] {
  return FAQS.filter((f) => f.category === category)
}

/** The pricing and billing questions for one solution's pricing page: its own, plus those about both. */
export function pricingFaqsFor(solution: string): FaqItem[] {
  return faqsInCategory('pricingBilling').filter((f) => !f.solution || f.solution === solution)
}

/** A question and its answer in one language. */
export function localizedFaq(item: FaqItem, locale: Locale): { question: string; answer: string } {
  return locale === 'ar' ? { question: item.questionAr, answer: item.answerAr } : { question: item.question, answer: item.answer }
}

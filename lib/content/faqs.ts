/**
 * The site's frequently asked questions, in both languages, as plain data.
 *
 * The FAQ section (homepage and /faq) shows all of them with category
 * filters; the pricing pages show the pricing and billing ones. Keeping the
 * data out of the client component lets server-rendered pages reuse it
 * without shipping it as JavaScript.
 */
import type { Locale } from '@/lib/i18n'
import { PM_PLAN_PRICES } from './pmPlans'
import { PROVIDER_PRICING_COPY, providerPlanPrices } from './providerPricing'

// Prices and fees in the answers come from the plans data, so they always match the plans.
const PM = PM_PLAN_PRICES
const [, SP_GROWTH] = providerPlanPrices()
const [SP_FREE_FEE, SP_GROWTH_FEE] = PROVIDER_PRICING_COPY.en.plans.map((p) => p.platformFee)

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
      'Accez.cloud is one platform with two solutions. Property management runs the whole operation for property managers, landlords and serviced apartment operators: reservations synced with Airbnb, Booking.com and Expedia, rent, work orders, owners and payouts, and sales. 3eesh.life lets service businesses list their business and take bookings from their own clients and new customers. The two solutions are separate account types.',
    answerAr:
      'Accez.cloud منصة واحدة بحلّين. إدارة العقارات تدير العملية بالكامل لمديري العقارات والملاك ومشغّلي الشقق المخدومة: حجوزات متزامنة مع Airbnb وBooking.com وExpedia، والإيجارات، وأوامر العمل، والملاك والمدفوعات، والمبيعات. و3eesh.life تتيح للأنشطة الخدمية إدراج نشاطها واستقبال الحجوزات من عملائها ومن عملاء جدد. والحلّان نوعا حساب منفصلان.',
  },
  {
    category: 'pricingBilling',
    solution: 'property-managers',
    question: 'How much does Accez property management cost?',
    questionAr: 'كم تكلفة أكسيز لإدارة العقارات؟',
    answer:
      `There is a Free plan, Basic at SAR ${PM.basic.monthly}/month (3 properties with unlimited units), Professional at SAR ${PM.professional.monthly}/month (10 properties with unlimited units), and Enterprise for larger portfolios. Property management plans are separate from 3eesh.life plans.`,
    answerAr:
      `هناك خطة مجانية، والأساسية بـ ${PM.basic.monthly} ريالًا شهريًا (3 عقارات بوحدات غير محدودة)، والاحترافية بـ ${PM.professional.monthly} ريالًا شهريًا (10 عقارات بوحدات غير محدودة)، وخطة المؤسسات للمحافظ الأكبر. وخطط إدارة العقارات منفصلة عن خطط 3eesh.life.`,
  },
  {
    category: 'pricingBilling',
    solution: '3eesh-life',
    question: 'How much does 3eesh.life cost?',
    questionAr: 'كم تكلفة 3eesh.life؟',
    answer:
      `There is a Free plan and Growth at SAR ${SP_GROWTH}/month. A ${SP_FREE_FEE} (Free) or ${SP_GROWTH_FEE} (Growth) platform fee applies once, to a new client's first marketplace booking; direct bookings carry no platform fee. Card processing through Stripe or Tap is charged separately.`,
    answerAr:
      `هناك خطة مجانية، والنمو بـ ${SP_GROWTH} ريالًا شهريًا. وتُحتسب رسوم منصة ${SP_FREE_FEE} (المجانية) أو ${SP_GROWTH_FEE} (النمو) مرة واحدة على أول حجز لعميل جديد من السوق، ولا رسوم منصة على الحجوزات المباشرة. ومعالجة البطاقات عبر Stripe أو Tap تُحتسب بشكل منفصل.`,
  },
  {
    category: 'channelsIntegrations',
    question: 'Which booking platforms does Accez.cloud integrate with?',
    questionAr: 'ما هي منصات الحجز التي يتكامل معها Accez.cloud؟',
    answer:
      'Accez.cloud connects with Airbnb, Booking.com and Expedia, and syncs calendars through the RoomCloud channel manager and iCal. You manage all your bookings from one dashboard.',
    answerAr:
      'يتكامل Accez.cloud مع Airbnb وBooking.com وExpedia، ويزامن التقاويم عبر مدير القنوات RoomCloud وiCal. تدير جميع حجوزاتك من لوحة تحكم واحدة.',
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
    question: 'What happens if I cancel my subscription?',
    questionAr: 'ماذا يحدث إذا ألغيت اشتراكي؟',
    answer:
      'When you cancel, your subscription stays active until the end of the period you have already paid for, and then it does not renew. The Refund & Cancellation Policy for your solution explains which subscription fees can be refunded.',
    answerAr:
      'عند الإلغاء يبقى اشتراكك نشطًا حتى نهاية المدة المدفوعة مسبقًا، ولا يتجدد بعدها. وتوضح سياسة الاسترداد والإلغاء الخاصة بحلّك أي رسوم اشتراك يمكن استردادها.',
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

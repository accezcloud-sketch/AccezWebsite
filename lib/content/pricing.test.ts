import { readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { en } from '@/translations/en'
import { ar } from '@/translations/ar'
import { FAQS, pricingFaqsFor } from './faqs'
import { CHANNEL_MANAGER_ADD_ON, PLATFORM_FEE, PLATFORM_FEE_PERCENT, formatSar } from './pricing'
import { PM_PRICING_COPY } from './pmPlans'
import { PROVIDER_PRICING_COPY } from './providerPricing'
import { solutionByKey } from '@/lib/platform/solutions'

const ALL_COPY = [PM_PRICING_COPY.en, PM_PRICING_COPY.ar, PROVIDER_PRICING_COPY.en, PROVIDER_PRICING_COPY.ar]

const ROOT = path.join(import.meta.dirname, '..', '..')
const read = (...p: string[]) => readFileSync(path.join(ROOT, ...p), 'utf8')
const LEGAL = readdirSync(path.join(ROOT, 'components', 'legal')).filter((f) => /^(Terms|Refund|Privacy)Content(Ar)?\.tsx$/.test(f))
const BLOG = readdirSync(path.join(ROOT, 'content', 'blog')).filter((f) => f.endsWith('.md'))

const COST_FAQS = FAQS.filter((f) => /^How much does .* cost\?$/.test(f.question))

describe('pricing (team decision, 18 Dec 2026; spec v2, 19 Dec 2026)', () => {
  it('charges one processing fee on every booking, and prices the add-on at USD 30 in riyals', () => {
    expect(PLATFORM_FEE_PERCENT).toBe(1)
    expect(PLATFORM_FEE).toBe('1%')
    expect(CHANNEL_MANAGER_ADD_ON).toEqual({ monthlyUsd: 30, monthlySar: 112.5 })
  })

  it('formats riyal amounts the way the cards show them', () => {
    expect(formatSar(112.5, 'en')).toBe('SAR 112.50')
    expect(formatSar(112.5, 'ar')).toBe('112.50 ريال')
    expect(formatSar(40, 'en')).toBe('SAR 40')
  })

  it('shows the same fee on every pricing card, in both languages', () => {
    for (const copy of ALL_COPY) {
      expect(copy.titleAccent).toContain(PLATFORM_FEE)
      expect(copy.subtitle).toContain(PLATFORM_FEE)
      expect(copy.cards[0].fee?.value).toBe(PLATFORM_FEE)
    }
    // One property management card; the add-on sits inside it, not as a second plan.
    expect(PM_PRICING_COPY.en.cards).toHaveLength(1)
    expect(PM_PRICING_COPY.ar.cards).toHaveLength(1)
    expect(PM_PRICING_COPY.en.cards[0].addOn?.price).toBe('SAR 112.50')
    expect(PM_PRICING_COPY.ar.cards[0].addOn?.price).toBe('112.50 ريال')
  })

  it('has no plans, tiers or old prices left anywhere in the pricing copy or FAQ', () => {
    const text = JSON.stringify([ALL_COPY, FAQS])
    for (const old of [/Growth/, /النمو/, /\bBasic\b(?! analytics)/, /Professional/, /Enterprise/, /(?<!التحليلات )الأساسية/, /الاحترافية/, /المؤسسات/, /185/, /3\.5 ?%/, /\b5 ?%/, /(?<![\d.])3 ?%/, /SAR 6\b/, /6 ريالات/, /first (marketplace )?booking/i, /أول حجز/, /no ((platform|processing) )?fee on direct/i]) {
      expect(text, String(old)).not.toMatch(old)
    }
  })

  it('says payment provider fees are separate from the 1%, never that they are included', () => {
    for (const copy of ALL_COPY) expect(copy.subtitle).toMatch(/Payment provider fees are separate from the 1%|رسوم مزوّد الدفع منفصلة عن رسوم 1%/)
    expect(COST_FAQS).toHaveLength(2)
    for (const f of COST_FAQS) {
      expect(f.answer).toContain('The 1% processing fee is separate from any payment provider fees that apply. Payment provider fees depend on the provider (Stripe or Tap), the payment method and the merchant agreement.')
      expect(f.answerAr).toContain('ورسوم المعالجة 1% منفصلة عن أي رسوم لمزوّد الدفع قد تنطبق')
    }
    const text = JSON.stringify([ALL_COPY, FAQS])
    for (const wrong of [/charged separately/, /processing (is )?(free|included)/i, /provider fees? (is |are )?(free|included)/i, /bank fee/i, /تُحتسب بشكل منفصل/]) expect(text, String(wrong)).not.toMatch(wrong)
  })

  it('says prices include VAT where it applies, on both pricing pages and in both cost answers', () => {
    for (const copy of [PM_PRICING_COPY.en, PROVIDER_PRICING_COPY.en]) expect(copy.subtitle).toContain('Prices include VAT where it applies.')
    for (const copy of [PM_PRICING_COPY.ar, PROVIDER_PRICING_COPY.ar]) expect(copy.subtitle).toContain('الأسعار تشمل ضريبة القيمة المضافة حيثما تنطبق.')
    for (const f of COST_FAQS) {
      expect(f.answer).toContain('Prices include VAT where it applies.')
      expect(f.answerAr).toContain('الأسعار تشمل ضريبة القيمة المضافة حيثما تنطبق.')
    }
  })

  it('never says property management has no monthly fee or no subscription (the add-on is monthly)', () => {
    const pm = solutionByKey('property-managers')!
    const text = JSON.stringify([PM_PRICING_COPY, pricingFaqsFor('property-managers').filter((f) => f.solution), pm.pricingNote, pm.pricingDescription])
    for (const wrong of [/no monthly (fee|plans?)/i, /no subscription/i, /رسوم شهرية/, /باقات شهرية/, /اشتراك/]) expect(text, String(wrong)).not.toMatch(wrong)
    expect(PM_PRICING_COPY.en.subtitle).toContain('No plans to buy')
  })

  it('states which bookings carry the fee, for each solution', () => {
    for (const s of [PM_PRICING_COPY.en.subtitle, COST_FAQS[0].answer]) expect(s).toContain('paid through Accez')
    for (const s of [PROVIDER_PRICING_COPY.en.subtitle, COST_FAQS[1].answer]) expect(s).toContain('each booking a customer makes through 3eesh.life')
    expect(JSON.stringify([ALL_COPY, FAQS])).not.toMatch(/every (booking|reservation)/i)
  })

  it('gives the worked examples from the spec: PM online and refund, 3eesh.life all three', () => {
    const worked = (solution: string) => pricingFaqsFor(solution).find((f) => f.question.startsWith('How is the 1% processing fee worked out'))!
    const pm = worked('property-managers')
    const sp = worked('3eesh-life')
    for (const f of [pm, sp]) {
      expect(f.answer).toContain('a SAR 500 booking paid online carries a SAR 5 processing fee, deducted from your payout')
      expect(f.answer).toContain('refund SAR 200 of that booking to the customer, the fee drops to SAR 3')
      expect(f.answerAr).toMatch(/500 ريال[\s\S]*5 ريالات[\s\S]*200 ريال[\s\S]*3 ريالات/)
    }
    expect(sp.answer).toContain('The same SAR 500 booking paid at your venue carries the same SAR 5, billed to you later.')
    expect(pm.answer).not.toMatch(/venue/)
    for (const s of ['property-managers', '3eesh-life']) {
      expect(pricingFaqsFor(s).some((f) => f.solution === s && /refunds, cancellations and no shows/.test(f.question))).toBe(true)
    }
  })

  it('quotes the same fee and add-on price in the FAQ, in both languages', () => {
    const pm = FAQS.find((f) => f.question === 'How much does Accez property management cost?')!
    expect(pm.answer).toContain('1% processing fee')
    expect(pm.answer).toContain('SAR 112.50 a month (USD 30)')
    expect(pm.answerAr).toContain('112.50 ريال شهريًا')
    const sp = FAQS.find((f) => f.question === 'How much does 3eesh.life cost?')!
    expect(sp.answer).toContain('1% processing fee on each booking a customer makes through 3eesh.life')
    expect(sp.answerAr).toContain('رسوم معالجة 1%')
  })

  it('shows no discount, launch, trial or VAT breakdown', () => {
    const text = JSON.stringify([PM_PRICING_COPY, FAQS])
    for (const word of [/50 ?%/, /launch/i, /discount/i, /\boff\b/i, /trial/i, /300/, /1,000/, /15 ?%/, /excl/i, /\+ ?VAT/, /plus VAT/i, /VAT (of|at) /i, /خصم/, /(?<!ت)وفر/, /تجربة/, /غير شامل/]) expect(text, String(word)).not.toMatch(word)
  })

  it('lists no feature the product does not have', () => {
    const text = JSON.stringify([en, ar, ALL_COPY])
    for (const claim of [/tenant perks/i, /news feed/i, /amenit/i, /owner portal/i, /announcement/i, /api access/i, /branded domain/i, /امتيازات/, /حجز المرافق/, /بوابة مالك/]) {
      expect(text, String(claim)).not.toMatch(claim)
    }
  })
})

describe('owner ruling, 20 Dec 2026: no tips, OTA or self added booking rules for the fee', () => {
  // Say nothing about tips, about Airbnb, Booking.com or Expedia reservations
  // and the fee, or about bookings the business adds itself (phone, walk in).
  const FEE_RULES = [
    /\btips\b/i, /إكرامي/, /بقشيش/,
    /(Airbnb|Booking\.com|Expedia)[^.]*(carr(y|ies) (no|none)|no Accez (platform|processing) fee|\bnone\b)/i,
    /(none|no (Accez )?(platform|processing) fee) on (reservations|bookings) (from|that come in from) (Airbnb|Booking\.com|Expedia)/i,
    /(لا|بلا|ولا) (تُحتسب )?(رسوم|شيئًا)[^.]*(Airbnb|Booking\.com|Expedia)/,
    /(Airbnb|Booking\.com|Expedia)[^.]*(فلا تحمل|لا رسوم)/,
    /(bookings?|reservations?) (you|the business|the salon|your staff)[^.]{0,30}(add|adds|enter)\b/i,
    /walk-?in booking/i, /phone booking/i,
    /تضيفها بنفسك|يضيفها (النشاط|الصالون) بنفسه|يدخلها فريقك|حجز هاتفي|حجز حضوري/,
  ]
  const expectClean = (label: string, text: string) => {
    for (const rule of FEE_RULES) expect(text, `${label}: ${rule}`).not.toMatch(rule)
  }

  it('keeps them out of the pricing copy and every FAQ', () => {
    expectClean('pricing copy', JSON.stringify(ALL_COPY))
    expectClean('FAQs', JSON.stringify(FAQS))
  })

  it('keeps them out of the legal pages, in both languages', () => {
    expect(LEGAL.length).toBeGreaterThanOrEqual(6)
    for (const file of LEGAL) expectClean(file, read('components', 'legal', file))
  })

  it('keeps them out of llms.txt and the blog posts about the fee', () => {
    expectClean('llms.txt', read('app', 'llms.txt', 'route.ts'))
    for (const file of BLOG) {
      const text = read('content', 'blog', file)
      if (/processing fee|رسوم معالجة/.test(text)) expectClean(file, text.replace(/(local|practical|energy-saving|screening|barbershop|Hajj and Umrah) tips/gi, ''))
    }
  })

  it('still says the 1% applies at the venue and is billed later', () => {
    const sp = FAQS.find((f) => f.question === 'Do I pay the processing fee on bookings paid at my venue?')!
    expect(sp.answer).toContain('whether they pay online or at your venue')
    expect(sp.answer).toContain('billed to you later, so you keep a card or bank account on file, or sign an agreement to be invoiced')
    expect(read('components', 'legal', 'TermsContent.tsx')).toContain('the 1% processing fee is still due')
  })
})

describe('owner ruling, 30 Dec 2026: the 1% is the processing fee; Stripe and Tap charge payment provider fees', () => {
  // Our 1% is called the processing fee (Arabic رسوم المعالجة), never the
  // platform fee or "1% per booking". The fees Stripe or Tap charge are payment
  // provider fees (رسوم مزوّد الدفع), so the two never share a name.
  const OLD_NAMES = [/platform fee/i, /رسوم منصة/, /رسوم المنصة/, /رسم المنصة/, /رسوم منصت/, /\d% per (\S+ )?booking/i, /1% لكل حجز/]
  const PROVIDER_AS_PROCESSING = [/(payment|card) processing fee/i, /رسوم (ل)?معالجة (المدفوعات|الدفع)/, /رسوم معالجة دفع/]
  const listFiles = (dir: string, re: RegExp) => readdirSync(path.join(ROOT, dir)).filter((f) => re.test(f) && !/\.test\./.test(f)).map((f) => path.join(dir, f))
  const SURFACES = [
    ...listFiles('lib/content', /\.ts$/),
    ...listFiles('lib/platform', /\.ts$/),
    ...listFiles('components/legal', /\.tsx$/),
    ...listFiles('content/blog', /\.md$/),
    'app/llms.txt/route.ts',
    'components/pricing/pricingRoute.tsx',
  ]

  it('never calls the 1% a platform fee, or a fee per booking, on any surface', () => {
    for (const file of SURFACES) {
      const text = read(file)
      for (const rule of [...OLD_NAMES, ...PROVIDER_AS_PROCESSING]) expect(text, `${file}: ${rule}`).not.toMatch(rule)
    }
  })

  it('heads both pricing pages with the processing fee', () => {
    for (const copy of [PM_PRICING_COPY.en, PROVIDER_PRICING_COPY.en]) expect(copy.titleAccent).toBe('1% processing fee')
    for (const copy of [PM_PRICING_COPY.ar, PROVIDER_PRICING_COPY.ar]) expect(copy.titleAccent).toBe('ورسوم معالجة 1%')
    expect(solutionByKey('property-managers')!.pricingNote).toEqual({ en: 'Free to join, 1% processing fee', ar: 'انضمام مجاني، ورسوم معالجة 1%' })
    expect(solutionByKey('3eesh-life')!.pricingNote).toEqual({ en: '1% processing fee, no monthly fee', ar: 'رسوم معالجة 1%، بلا رسوم شهرية' })
  })

  it('names Stripe and Tap fees payment provider fees in the Terms, in both languages', () => {
    expect(read('components', 'legal', 'TermsContent.tsx')).toContain('The 1% processing fee is separate from any\n          payment provider fees that apply.')
    expect(read('components', 'legal', 'TermsContentAr.tsx')).toContain('رسوم المعالجة البالغة ١٪ منفصلة عن أي رسوم لمزوّد الدفع')
  })
})

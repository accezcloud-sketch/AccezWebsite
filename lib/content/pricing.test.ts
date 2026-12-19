import { describe, expect, it } from 'vitest'
import { en } from '@/translations/en'
import { ar } from '@/translations/ar'
import { FAQS, pricingFaqsFor } from './faqs'
import { CHANNEL_MANAGER_ADD_ON, PLATFORM_FEE, PLATFORM_FEE_PERCENT, formatSar } from './pricing'
import { PM_PRICING_COPY } from './pmPlans'
import { PROVIDER_PRICING_COPY } from './providerPricing'

const ALL_COPY = [PM_PRICING_COPY.en, PM_PRICING_COPY.ar, PROVIDER_PRICING_COPY.en, PROVIDER_PRICING_COPY.ar]

describe('pricing (team decision, 18 Dec 2026)', () => {
  it('charges one platform fee on every booking, and prices the add-on at USD 30 in riyals', () => {
    expect(PLATFORM_FEE_PERCENT).toBe(3)
    expect(PLATFORM_FEE).toBe('3%')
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
    expect(PM_PRICING_COPY.en.cards[1].price).toBe('SAR 112.50')
    expect(PM_PRICING_COPY.ar.cards[1].price).toBe('112.50 ريال')
  })

  it('has no plans, tiers or old prices left anywhere in the pricing copy or FAQ', () => {
    const text = JSON.stringify([ALL_COPY, FAQS])
    for (const old of [/Growth/, /النمو/, /\bBasic\b(?! analytics)/, /Professional/, /Enterprise/, /(?<!التحليلات )الأساسية/, /الاحترافية/, /المؤسسات/, /185/, /3\.5 ?%/, /\b5 ?%/, /first (marketplace )?booking/i, /أول حجز/, /no (platform )?fee on direct/i]) {
      expect(text, String(old)).not.toMatch(old)
    }
  })

  it('always says card processing is charged separately', () => {
    for (const copy of ALL_COPY) expect(copy.subtitle).toMatch(/charged separately|تُحتسب بشكل منفصل/)
    for (const f of pricingFaqsFor('property-managers').concat(pricingFaqsFor('3eesh-life')).filter((f) => /cost\?$/.test(f.question))) {
      expect(f.answer).toContain('charged separately')
      expect(f.answerAr).toContain('تُحتسب بشكل منفصل')
    }
  })

  it('quotes the same fee and add-on price in the FAQ, in both languages', () => {
    const pm = FAQS.find((f) => f.question === 'How much does Accez property management cost?')!
    expect(pm.answer).toContain('3% platform fee')
    expect(pm.answer).toContain('SAR 112.50 a month (USD 30)')
    expect(pm.answerAr).toContain('112.50 ريال شهريًا')
    const sp = FAQS.find((f) => f.question === 'How much does 3eesh.life cost?')!
    expect(sp.answer).toContain('3% platform fee on every booking')
    expect(sp.answerAr).toContain('رسوم منصة 3%')
  })

  it('shows no discount, launch, trial or VAT claims', () => {
    const text = JSON.stringify([PM_PRICING_COPY, FAQS])
    for (const word of [/50 ?%/, /launch/i, /discount/i, /\boff\b/i, /trial/i, /\bVAT\b/, /خصم/, /(?<!ت)وفر/, /تجربة/, /ضريبة/]) expect(text, String(word)).not.toMatch(word)
  })

  it('lists no feature the product does not have', () => {
    const text = JSON.stringify([en, ar, ALL_COPY])
    for (const claim of [/tenant perks/i, /news feed/i, /amenit/i, /owner portal/i, /announcement/i, /api access/i, /branded domain/i, /امتيازات/, /حجز المرافق/, /بوابة مالك/]) {
      expect(text, String(claim)).not.toMatch(claim)
    }
  })
})

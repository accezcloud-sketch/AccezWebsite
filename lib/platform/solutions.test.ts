import { customerTypesOf } from './audiences'
import { describe, expect, it } from 'vitest'
import { PLATFORM_SOLUTIONS, brandedSolutionForPath, solutionByKey } from './solutions'
import { TITLE_MAX, TITLE_SUFFIX } from '@/lib/site'

describe('PLATFORM_SOLUTIONS', () => {
  it('has unique, URL-safe keys', () => {
    const keys = PLATFORM_SOLUTIONS.map((s) => s.key)
    expect(new Set(keys).size).toBe(keys.length)
    keys.forEach((k) => expect(k).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/))
  })

  it('gives every solution complete copy in both languages', () => {
    for (const s of PLATFORM_SOLUTIONS) {
      for (const field of [s.name, s.pageTitle, s.pageDescription, s.audience, s.role, s.roleSummary, s.summary, s.pricingNote]) {
        expect(field.en.trim(), s.key).not.toBe('')
        expect(field.ar.trim(), s.key).not.toBe('')
      }
      // Every field but the name and the sign-in role is written in Arabic; a
      // brand name such as 3eesh.life is written in Latin letters in both languages.
      for (const field of [s.pageTitle, s.pageDescription, s.audience, s.roleSummary, s.summary, s.pricingNote]) {
        expect(field.ar, s.key).toMatch(/[؀-ۿ]/)
      }
    }
  })

  it('gives every solution its own pricing route and legal audience', () => {
    for (const s of PLATFORM_SOLUTIONS) expect(s.pricingHref).toBe(`/pricing/${s.key}`)
    const audiences = PLATFORM_SOLUTIONS.map((s) => s.legalAudience)
    expect(new Set(audiences).size).toBe(audiences.length)
  })

  it('gives every solution page a search title that fits with the suffix', () => {
    for (const s of PLATFORM_SOLUTIONS) {
      for (const locale of ['en', 'ar'] as const) {
        const title = `${s.pageTitle[locale]}${TITLE_SUFFIX}`
        expect(title.length, title).toBeLessThanOrEqual(TITLE_MAX)
      }
    }
  })

  it('looks solutions up by key', () => {
    expect(solutionByKey('3eesh-life')?.legalAudience).toBe('sp')
    expect(solutionByKey('nope')).toBeUndefined()
  })
})

describe('solution pages', () => {
  it('every solution has a plans component for its pricing page', async () => {
    const { SOLUTION_PRICING } = await import('@/components/pricing/solutionPricing')
    for (const s of PLATFORM_SOLUTIONS) expect(SOLUTION_PRICING[s.key], s.key).toBeDefined()
  })

  it('the homepage showcases property management only', async () => {
    const { SOLUTION_SHOWCASE } = await import('@/components/home/solutionShowcase')
    expect(Object.keys(SOLUTION_SHOWCASE)).toEqual(['property-managers'])
  })
})

describe('solution pages', () => {
  it('every solution has a page under /solutions/', async () => {
    const { SOLUTION_PAGES } = await import('@/components/solutions/solutionPages')
    for (const s of PLATFORM_SOLUTIONS) {
      expect(s.href).toBe(`/solutions/${s.key}`)
      expect(SOLUTION_PAGES[s.key], s.key).toBeDefined()
    }
  })
})

describe('solutionForPath', () => {
  it('finds the solution a page belongs to, in either language', async () => {
    const { solutionForPath } = await import('./solutions')
    expect(solutionForPath('/solutions/3eesh-life/')?.key).toBe('3eesh-life')
    expect(solutionForPath('/ar/pricing/3eesh-life/')?.key).toBe('3eesh-life')
    expect(solutionForPath('/terms/property-managers/')?.key).toBe('property-managers')
    expect(solutionForPath('/')).toBeUndefined()
    expect(solutionForPath('/blog/some-post/')).toBeUndefined()
  })

  it('gives every solution a main action', () => {
    for (const s of PLATFORM_SOLUTIONS) expect(s.primaryAction.label.en, s.key).toBeTruthy()
  })
})

describe('brandedSolutionForPath', () => {
  it('gives every 3eesh.life page its own brand, in both languages', () => {
    for (const path of ['/solutions/3eesh-life/', '/pricing/3eesh-life/', '/terms/3eesh-life/', '/privacy/3eesh-life/', '/refund-policy/3eesh-life/']) {
      expect(brandedSolutionForPath(path)?.key, path).toBe('3eesh-life')
      expect(brandedSolutionForPath(`/ar${path}`)?.key, `/ar${path}`).toBe('3eesh-life')
    }
  })

  it('keeps the Accez brand everywhere else', () => {
    for (const path of ['/', '/ar', '/about/', '/solutions/property-managers/', '/pricing/property-managers/', '/terms/', '/blog/accez-vs-fresha-salon-booking-software-pricing/']) {
      expect(brandedSolutionForPath(path), path).toBeUndefined()
    }
  })

  it('has a complete brand for every solution that has one', () => {
    for (const s of PLATFORM_SOLUTIONS.filter((x) => x.brand)) {
      expect(s.logo, s.key).toBeTruthy()
      for (const l of ['en', 'ar'] as const) {
        expect(s.brand!.tagline[l], s.key).toBeTruthy()
        expect(s.brand!.operator[l], s.key).toBeTruthy()
        expect(`${s.brand!.tagline[l]} ${s.brand!.operator[l]} ${s.brand!.companyInfo[l]}`, s.key).not.toMatch(/[–—]| - /)
      }
      for (const url of Object.values(s.brand!.socials)) expect(url, s.key).toMatch(/^https:\/\//)
    }
  })

  // Team, 8 Dec 2026: 3eesh.life is for service businesses, never presented as
  // for one kind of business; its footer names Cloud Valley LLC the same way the Accez footer does.
  it('presents 3eesh.life for service businesses, by Cloud Valley LLC', () => {
    const s = PLATFORM_SOLUTIONS.find((x) => x.key === '3eesh-life')!
    const trades = /salon|barber|spa\b|spas|trainer|coach|wellness|fitness|beauty|صالون|حلاق|سبا|منتجع|مدرب|لياقة|تجميل/i
    for (const l of ['en', 'ar'] as const) {
      for (const text of [s.roleSummary[l], s.summary[l], s.pageTitle[l], s.pageDescription[l], s.pricingDescription[l], s.brand!.tagline[l]]) expect(text).not.toMatch(trades)
    }
    for (const c of customerTypesOf('3eesh-life')) for (const l of ['en', 'ar'] as const) expect(`${c.name[l]} ${c.summary[l]}`).not.toMatch(trades)
    expect(s.brand!.operator.en).toBe('3eesh.life')
    expect(s.brand!.companyInfo.en).toBe('3eesh.life is a Cloud Valley LLC company')
    expect(s.brand!.companyInfo.ar).toContain('كلاود فالي')
  })
})

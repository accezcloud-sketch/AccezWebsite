import { describe, expect, it } from 'vitest'
import { ORGANIZATION_ID, organizationSchema, pricingUrl, providerMarketplaceSchema, softwareApplicationSchema, websiteSchema } from './siteSchema'

describe('site schema', () => {
  it('describes the website and points to the one Organization', () => {
    const w = websiteSchema()
    expect(w['@type']).toBe('WebSite')
    expect(w.publisher).toEqual({ '@id': ORGANIZATION_ID })
  })

  it('builds the product for each homepage language', () => {
    const ar = softwareApplicationSchema('ar', 'وصف')
    expect(ar.url).toBe('https://www.accez.cloud/ar/')
    expect(ar.offers.map((o) => o.url)).toEqual(['https://www.accez.cloud/ar/pricing/property-managers/', 'https://www.accez.cloud/ar/pricing/property-managers/'])
    expect(softwareApplicationSchema('en', 'd').offers[0].url).toBe('https://www.accez.cloud/pricing/property-managers/')
    expect(ar.provider).toEqual({ '@id': ORGANIZATION_ID })
  })

  it('gives property management the free offer with its fee, and the add-on price', () => {
    const [main, addOn] = softwareApplicationSchema('en', 'd').offers
    expect(main).toMatchObject({ price: 0, priceCurrency: 'SAR' })
    expect(main.description).toContain('1% processing fee on each unit reservation and service booking paid through Accez')
    expect(main.description).toContain('Prices include VAT where it applies.')
    expect(addOn).toMatchObject({ name: 'Channel manager add-on', price: 112.5, priceCurrency: 'SAR' })
  })

  it('gives the marketplace its free offer and fee, and no second Organization', () => {
    const s = providerMarketplaceSchema('en', 'desc')
    expect(s.offers).toMatchObject({ price: 0, priceCurrency: 'SAR' })
    expect(s.offers.description).toContain('1% processing fee on each booking a customer makes through 3eesh.life')
    expect(s.provider).toEqual({ '@id': ORGANIZATION_ID })
    expect(s.offers.url).toBe('https://www.accez.cloud/pricing/3eesh-life/')
    expect(providerMarketplaceSchema('ar', 'd').offers.url).toBe('https://www.accez.cloud/ar/pricing/3eesh-life/')
  })

  it('refuses a pricing link for a solution that does not exist', () => {
    expect(pricingUrl('property-managers', 'en')).toBe('https://www.accez.cloud/pricing/property-managers/')
    expect(() => pricingUrl('nope', 'en')).toThrow()
  })

  it('lists only features the product has', () => {
    const list = softwareApplicationSchema('en', 'd').featureList.join('\n')
    for (const claim of [/e-?sign/i, /campaign/i, /whatsapp/i, /portal/i]) expect(list, String(claim)).not.toMatch(claim)
  })

  it('gives the Organization the office address shown on About, and no phone', () => {
    const org = organizationSchema()
    expect(org['@id']).toBe(ORGANIZATION_ID)
    expect(org.address).toEqual({ '@type': 'PostalAddress', streetAddress: 'Almalqa', addressLocality: 'Riyadh', addressCountry: 'SA' })
    expect(JSON.stringify(org)).not.toMatch(/telephone|openingHours/)
  })
})

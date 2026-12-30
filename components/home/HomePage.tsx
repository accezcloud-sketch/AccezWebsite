import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Ecosystem from '@/components/Ecosystem'
import Trust from '@/components/Trust'
import FAQ from '@/components/FAQ'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import BlogStrip from '@/components/blog/BlogStrip'
import SolutionsShowcase from '@/components/home/SolutionsShowcase'
import Band from '@/components/ui/Band'
import type { Locale } from '@/lib/i18n'

/**
 * The homepage, shared by / and /ar/.
 *
 * About property management only (3eesh.life has its own pages; the hero
 * still offers a door to it): who it is for, a short tour, integrations,
 * property management questions, the blog and the contact form.
 */
export default function HomePage({ locale }: { locale: Locale }) {
  return (
    <main className="min-h-screen">
      <Header />
      <Band shade="base"><Hero locale={locale} /></Band>
      <Band shade="alt"><Ecosystem locale={locale} /></Band>
      <Band shade="base"><SolutionsShowcase locale={locale} /></Band>
      <Band shade="alt"><Trust locale={locale} /></Band>
      <Band shade="base"><FAQ solution="property-managers" /></Band>
      <Band shade="alt"><BlogStrip locale={locale} audience="property-managers" /></Band>
      <Band shade="base"><Contact /></Band>
      <Footer locale={locale} />
    </main>
  )
}

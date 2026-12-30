import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Ecosystem from '@/components/Ecosystem'
import AgentVideo from '@/components/product/AgentVideo'
import Trust from '@/components/Trust'
import BookingWebsite from '@/components/solutions/BookingWebsite'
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
 * still offers a door to it): the Accez Agent video, who it is for, a short tour, the booking
 * website, integrations, the blog and the contact form. Questions live on
 * /faq and on the solution pages, not here.
 */
export default function HomePage({ locale }: { locale: Locale }) {
  return (
    <main className="min-h-screen">
      <Header />
      <Band shade="base"><Hero locale={locale} /></Band>
      <Band shade="alt"><AgentVideo agent="accez" locale={locale} /></Band>
      <Band shade="base"><Ecosystem locale={locale} /></Band>
      <Band shade="alt"><SolutionsShowcase locale={locale} /></Band>
      <Band shade="base"><BookingWebsite solution="property-managers" locale={locale} /></Band>
      <Band shade="alt"><Trust locale={locale} /></Band>
      <Band shade="base"><BlogStrip locale={locale} audience="property-managers" /></Band>
      <Band shade="alt"><Contact /></Band>
      <Footer locale={locale} />
    </main>
  )
}

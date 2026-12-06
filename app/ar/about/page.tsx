import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import AboutPage from '@/components/AboutPage'
import RelatedPosts from '@/components/blog/RelatedPosts'
import { alternatesFor, localeUrl } from '@/lib/i18n'

// Arabic version of /about/. The page component already contains the Arabic
// copy; pinning the locale in app/ar/layout.tsx makes it render server-side so
// it can finally be indexed.
export const metadata: Metadata = {
  title: 'عن أكسيز، منصة واحدة بحلّين',
  description:
    'أكسيز منصة واحدة بحلّين، مبنية في الرياض من شركة كلاود فالي: برنامج أكسيز لإدارة العقارات، و3eesh.life لحجوزات الصالونات والحلاقين والسبا، بالعربية والإنجليزية.',
  alternates: alternatesFor('about', 'ar'),
  openGraph: {
    title: 'عن أكسيز، منصة واحدة بحلّين',
    description:
      'أكسيز.كلاود منصة واحدة بحلّين، مبنية في الرياض من شركة وادي السحاب: إدارة العقارات لمديري العقارات والملاك والشقق المخدومة، و3eesh.life لحجوزات الصالونات والحلاقين.',
    url: localeUrl('about', 'ar'),
    type: 'website',
    locale: 'ar_SA',
    images: [{ url: 'https://www.accez.cloud/images/og-image.png', width: 1200, height: 630, alt: 'عن أكسيز، منصة واحدة بحلّين' }],
  },
}

export default function Page() {
  return (
    <main className="min-h-screen">
      <Header />
      <AboutPage locale="ar" />
      <RelatedPosts about={'Accez, property management software, and 3eesh.life, a booking platform for salons, barbers and spas in Saudi Arabia, built in Riyadh.'} locale="ar" />
      <Footer locale="ar" />
    </main>
  )
}

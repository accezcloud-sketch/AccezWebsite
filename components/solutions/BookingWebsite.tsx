import { Link2, Palette, Rocket } from 'lucide-react'
import type { Locale } from '@/lib/i18n'
import SectionHeader from '@/components/SectionHeader'
import MoreFeatures from '@/components/product/MoreFeatures'

type Solution = 'property-managers' | '3eesh-life'

interface Copy {
  title: string
  subtitle: string
  items: { title: string; text: string }[]
}

/**
 * Each solution gives the business a public booking page of its own (a link,
 * not a custom domain), styled from its dashboard and published straight
 * away. Wording per solution: what each one's booking page settings offer.
 */
const COPY: Record<Solution, Record<Locale, Copy>> = {
  'property-managers': {
    en: {
      title: 'Your own booking website',
      subtitle: 'Guests book your units on your own public page.',
      items: [
        { title: 'Your own booking page', text: 'A public link for your company, created for you when you sign up' },
        { title: 'Customize your website', text: 'Add your logo and banner, and choose the colours and font to match your brand' },
        { title: 'Live in 5 minutes', text: 'Publish straight from your dashboard' },
      ],
    },
    ar: {
      title: 'موقع حجز خاص بك',
      subtitle: 'يحجز الضيوف وحداتك من صفحتك العامة الخاصة.',
      items: [
        { title: 'صفحة حجز خاصة بك', text: 'رابط عام لشركتك، يُنشأ لك عند التسجيل' },
        { title: 'خصّص موقعك', text: 'أضف شعارك والبانر، واختر الألوان والخط بما يناسب علامتك' },
        { title: 'جاهز خلال 5 دقائق', text: 'انشره مباشرة من لوحة التحكم' },
      ],
    },
  },
  '3eesh-life': {
    en: {
      title: 'Your own booking website',
      subtitle: 'Clients book you on your own public page.',
      items: [
        { title: 'Your own booking page', text: 'A link of your own that clients use to book you' },
        { title: 'Customize your website', text: 'Choose a theme, font and banner text size to match your brand' },
        { title: 'Live in 5 minutes', text: 'Publish straight from your dashboard' },
      ],
    },
    ar: {
      title: 'موقع حجز خاص بك',
      subtitle: 'يحجزك عملاؤك من صفحتك العامة الخاصة.',
      items: [
        { title: 'صفحة حجز خاصة بك', text: 'رابطك الخاص الذي يحجز منه عملاؤك' },
        { title: 'خصّص موقعك', text: 'اختر السمة والخط وحجم نص البانر بما يناسب علامتك' },
        { title: 'جاهز خلال 5 دقائق', text: 'انشره مباشرة من لوحة التحكم' },
      ],
    },
  },
}

const ICONS = [Link2, Palette, Rocket]

/** "Your own booking website": a section on each solution's page. */
export default function BookingWebsite({ solution, locale }: { solution: Solution; locale: Locale }) {
  const c = COPY[solution][locale]
  return (
    <section id="booking-website" className="section-y" style={{ background: 'var(--section-bg, var(--bg))' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <SectionHeader lead={c.title} subtitle={c.subtitle} />
        <MoreFeatures items={c.items.map((x, i) => ({ ...x, icon: ICONS[i] }))} />
      </div>
    </section>
  )
}

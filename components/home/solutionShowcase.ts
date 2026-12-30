import type { Bilingual } from '@/lib/platform/solutions'
import type { ShotKey } from '@/lib/product/shots'

export interface SolutionShowcase {
  /** A real screen for its row in the homepage tour. */
  shot: ShotKey
  title: Bilingual
  points: Bilingual[]
}

/**
 * How property management is shown on the homepage: a real screen, a promise
 * and three things it does. The homepage is about property management only;
 * 3eesh.life is presented on its own pages. The full story lives on the
 * solution's own page.
 */
export const SOLUTION_SHOWCASE: Record<string, SolutionShowcase> = {
  'property-managers': {
    shot: 'pmCalendar',
    title: { en: 'Run every property from one place', ar: 'أدر كل عقار من مكان واحد' },
    points: [
      { en: 'Reservations, with optional sync to Airbnb, Booking.com and Expedia', ar: 'حجوزات مع مزامنة اختيارية مع Airbnb وBooking.com وExpedia' },
      { en: 'Sale units, sales path and contracts', ar: 'وحدات البيع ومسار المبيعات والعقود' },
      { en: 'Leases, rent payments and billing', ar: 'عقود الإيجار ودفعات الإيجار والفوترة' },
    ],
  },
}

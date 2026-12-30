'use client'

import { useEffect, useRef } from 'react'
import type { Locale } from '@/lib/i18n'
import SectionHeader from '@/components/SectionHeader'

type Agent = 'accez' | 'eesh'

interface Copy {
  eyebrow: string
  lead: string
  accent: string
  subtitle: string
  label: string
}

/**
 * The in-app assistant of each solution, shown as its own short video
 * (public/videos/<agent>-agent-<locale>.mp4, 30 seconds, captions burned in).
 * The words here repeat what the video itself says.
 */
const COPY: Record<Agent, Record<Locale, Copy>> = {
  accez: {
    en: {
      eyebrow: 'Now all in one chat',
      lead: 'Ask. Check.',
      accent: 'Confirm.',
      subtitle: 'Just type what you need, from repairs to weekend prices. Accez Agent prepares the change, and nothing changes until you confirm.',
      label: 'Accez Agent: a 30 second video',
    },
    ar: {
      eyebrow: 'الآن كلها في محادثة واحدة',
      lead: 'اسأل. راجع.',
      accent: 'أكّد.',
      subtitle: 'اكتب ما تحتاجه، من الصيانة إلى أسعار نهاية الأسبوع. يجهّز لك مساعد أكسيز التغيير، ولا يتغير شيء قبل أن تؤكّد.',
      label: 'مساعد أكسيز: فيديو مدته 30 ثانية',
    },
  },
  eesh: {
    en: {
      eyebrow: 'Now all in one chat',
      lead: 'Ask. Check.',
      accent: 'Confirm.',
      subtitle: 'Just type what you need, from one booking to your next offer. The assistant prepares the change, and nothing changes until you confirm.',
      label: '3eesh.life assistant: a 30 second video',
    },
    ar: {
      eyebrow: 'الآن كلها في محادثة واحدة',
      lead: 'اسأل. راجع.',
      accent: 'أكّد.',
      subtitle: 'اكتب ما تحتاجه، من حجز واحد إلى عرضك القادم. يجهّز لك المساعد التغيير، ولا يتغير شيء قبل أن تؤكّد.',
      label: 'مساعد 3eesh.life: فيديو مدته 30 ثانية',
    },
  },
}

/**
 * A section with the assistant video in the visitor's language. It plays
 * muted while it is on screen and pauses when scrolled away (not at all for
 * visitors who ask for reduced motion); the controls let anyone play, pause
 * or turn the sound on. Nothing is downloaded until it is near the screen.
 */
export default function AgentVideo({ agent, locale }: { agent: Agent; locale: Locale }) {
  const c = COPY[agent][locale]
  const ref = useRef<HTMLVideoElement>(null)
  const base = `/videos/${agent}-agent-${locale}`

  useEffect(() => {
    const video = ref.current
    if (!video) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {})
        else video.pause()
      },
      { threshold: 0.5 },
    )
    io.observe(video)
    return () => io.disconnect()
  }, [])

  return (
    <section id="agent" className="section-y" style={{ background: 'var(--section-bg, var(--bg))' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-8 lg:px-12">
        <SectionHeader eyebrow={c.eyebrow} lead={c.lead} accent={c.accent} subtitle={c.subtitle} />
        <div className="product-shot overflow-hidden" style={{ aspectRatio: '16 / 9' }}>
          <video
            ref={ref}
            key={base}
            className="block w-full h-full object-cover"
            poster={`${base}.webp`}
            muted
            loop
            playsInline
            controls
            preload="none"
            aria-label={c.label}
          >
            <source src={`${base}.mp4`} type="video/mp4" />
          </video>
        </div>
      </div>
    </section>
  )
}

'use client'

import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import type { Locale } from '@/lib/i18n'
import { shotSources, type ShotKey } from '@/lib/product/shots'
import { ShotImage } from './ProductShot'

export interface FeatureStep {
  title: string
  text: string
  shot: ShotKey
}

/**
 * A few steps on one side, the real screen for the chosen step on the other.
 * Pointing at a step (or clicking, arrow keys) shows its screenshot. The
 * screens of a block are captured at the same window size, so they all fill
 * one frame exactly; switching steps never moves or resizes anything. Built
 * as a tab list, so it is announced and operable as one.
 *
 * Below the large breakpoint the same steps are a swipeable row of cards
 * instead (StepCarousel): each card is a screenshot with its own title and
 * text, the next card peeks in from the side, and dots show where you are,
 * so it is clear there is more to see and every screen stays next to its words.
 */
export default function FeatureSteps({ id, steps, locale, flip = false }: {
  /** Stable name for this block (ids are derived from it, identical on server and client). */
  id: string
  steps: FeatureStep[]
  locale: Locale
  flip?: boolean
}) {
  const [active, setActive] = useState(0)
  const base = `steps-${id}`
  // The frame takes the block's screen shape (they share one; the tallest wins if not).
  const tallest = Math.max(...steps.map((s) => shotSources(s.shot, locale).height))

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const next = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? i - 1 : null
    if (next === null) return
    e.preventDefault()
    const to = (next + steps.length) % steps.length
    setActive(to)
    document.getElementById(`${base}-tab-${to}`)?.focus()
  }

  return (
    <>
    <StepCarousel base={base} steps={steps} locale={locale} tallest={tallest} />
    <div className={`hidden lg:grid grid-cols-1 ${flip ? 'lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]' : 'lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]'} gap-8 lg:gap-14 items-start`}>
      <div role="tablist" aria-orientation="vertical" className={`flex flex-col order-2 ${flip ? 'lg:order-2' : 'lg:order-1'}`}>
        {steps.map((s, i) => {
          const on = i === active
          return (
            <button
              key={s.title}
              id={`${base}-tab-${i}`}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls={`${base}-panel`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              onPointerEnter={(e) => { if (e.pointerType === 'mouse') setActive(i) }}
              onKeyDown={(e) => onKey(e, i)}
              className={`feature-step text-start py-5 ps-6 pe-2 ${on ? 'is-active' : ''}`}
            >
              <span className="block font-semibold leading-snug mb-1.5" style={{ fontSize: 'clamp(17px, 1.6vw, 20px)' }}>{s.title}</span>
              <span className="block leading-relaxed text-sm sm:text-[15px]">{s.text}</span>
            </button>
          )
        })}
      </div>
      <div id={`${base}-panel`} role="tabpanel" aria-labelledby={`${base}-tab-${active}`} className={`min-w-0 order-1 ${flip ? 'lg:order-1' : 'lg:order-2'}`}>
        <div className="product-shot relative" style={{ aspectRatio: `1440 / ${tallest}` }}>
          {steps.map((s, i) => (
            <div
              key={s.shot}
              aria-hidden={i !== active}
              className={`absolute inset-0 transition-opacity duration-300 motion-reduce:transition-none ${i === active ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
            >
              <ShotImage shot={s.shot} locale={locale} sizes="(min-width: 1024px) 700px, 92vw" />
            </div>
          ))}
        </div>
      </div>
    </div>
    </>
  )
}

const CAROUSEL_LABELS: Record<Locale, { hint: string; prev: string; next: string; goTo: string }> = {
  en: { hint: 'Swipe to see more', prev: 'Previous', next: 'Next', goTo: 'Show' },
  ar: { hint: 'اسحب لرؤية المزيد', prev: 'السابق', next: 'التالي', goTo: 'عرض' },
}

/** Phones and tablets: the steps as cards in a row you swipe through. */
function StepCarousel({ base, steps, locale, tallest }: { base: string; steps: FeatureStep[]; locale: Locale; tallest: number }) {
  const [active, setActive] = useState(0)
  const track = useRef<HTMLUListElement>(null)
  const l = CAROUSEL_LABELS[locale]

  // The card most in view is the current one (works in both reading directions).
  useEffect(() => {
    const root = track.current
    if (!root) return
    const cards = Array.from(root.children) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(cards.indexOf(e.target as HTMLElement))
      },
      { root, threshold: 0.6 },
    )
    cards.forEach((c) => io.observe(c))
    return () => io.disconnect()
  }, [steps.length])

  const goTo = (i: number) => {
    const card = track.current?.children[(i + steps.length) % steps.length] as HTMLElement | undefined
    card?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' })
  }

  const arrow = (dir: 1 | -1) => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="rtl:-scale-x-100" aria-hidden="true">
      <path d={dir === 1 ? 'M6 3l5 5-5 5' : 'M10 3L5 8l5 5'} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )

  return (
    <div className="lg:hidden">
      <ul
        ref={track}
        id={`${base}-carousel`}
        className="no-scrollbar -mx-4 sm:-mx-8 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-4 sm:px-8 scroll-px-4 sm:scroll-px-8 pb-2"
        aria-label={l.hint}
      >
        {steps.map((s, i) => (
          <li
            key={s.shot}
            className="w-[86%] sm:w-[70%] shrink-0 snap-start"
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${steps.length}: ${s.title}`}
          >
            <div className="product-shot relative" style={{ aspectRatio: `1440 / ${tallest}` }}>
              <div className="absolute inset-0"><ShotImage shot={s.shot} locale={locale} sizes="(min-width: 640px) 70vw, 86vw" /></div>
            </div>
            <p className="mt-4 font-semibold text-strong leading-snug" style={{ fontSize: 17 }}>{s.title}</p>
            <p className="mt-1 text-sm text-muted leading-relaxed">{s.text}</p>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-1.5">
          {steps.map((s, i) => (
            <button
              key={s.shot}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`${l.goTo} ${s.title}`}
              aria-current={i === active ? 'true' : undefined}
              className="h-2 rounded-full transition-[width,background-color] duration-200"
              style={{ width: i === active ? 22 : 8, background: i === active ? 'var(--accent-hi)' : 'var(--border-hi)' }}
            />
          ))}
          <span className="ms-3 text-xs text-faint">{l.hint}</span>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => goTo(active - 1)} aria-label={l.prev} aria-controls={`${base}-carousel`} className="inline-flex h-9 w-9 items-center justify-center rounded-full text-soft hover:text-strong" style={{ border: '1px solid var(--border-hi)' }}>{arrow(-1)}</button>
          <button type="button" onClick={() => goTo(active + 1)} aria-label={l.next} aria-controls={`${base}-carousel`} className="inline-flex h-9 w-9 items-center justify-center rounded-full text-soft hover:text-strong" style={{ border: '1px solid var(--border-hi)' }}>{arrow(1)}</button>
        </div>
      </div>
    </div>
  )
}

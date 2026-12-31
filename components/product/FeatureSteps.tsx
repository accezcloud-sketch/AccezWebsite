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
 * Below the large breakpoint (phones and tablets) the same steps are a
 * scroll story instead (StepStory): the block stays pinned under the navbar
 * while the visitor scrolls, the screen on top and every step listed below it
 * with the current one open, and each stretch of scrolling moves to the next
 * step. Tapping a step jumps to it.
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
    <StepStory steps={steps} locale={locale} tallest={tallest} />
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

const STORY_LABELS: Record<Locale, { hint: string; goTo: string }> = {
  en: { hint: 'Scroll to see more', goTo: 'Show' },
  ar: { hint: 'مرّر لرؤية المزيد', goTo: 'عرض' },
}

/** How much page scrolling each step gets, as a share of the screen height. */
const STEP_SCROLL = 0.6

/**
 * Phones and tablets: the block pins under the navbar and scrolling moves
 * through the steps: the screen on top, the list of steps below it. The outer
 * box is as tall as the pinned panel plus STEP_SCROLL screens per step, so
 * the page keeps its normal scroll and nothing is hijacked.
 */
function StepStory({ steps, locale, tallest }: { steps: FeatureStep[]; locale: Locale; tallest: number }) {
  const [active, setActive] = useState(0)
  const outer = useRef<HTMLDivElement>(null)
  const l = STORY_LABELS[locale]
  const n = steps.length

  useEffect(() => {
    const el = outer.current
    if (!el) return
    let frame = 0
    const update = () => {
      frame = 0
      const travel = window.innerHeight * STEP_SCROLL * n
      const progress = -el.getBoundingClientRect().top / travel
      setActive(Math.min(n - 1, Math.max(0, Math.floor(progress * n))))
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [n])

  const goTo = (i: number) => {
    const el = outer.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: top + window.innerHeight * STEP_SCROLL * (i + 0.5), behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <div ref={outer} className="lg:hidden relative" style={{ height: `calc(100svh - var(--nav-h) + ${n * STEP_SCROLL * 100}svh)` }}>
      <div className="sticky flex flex-col justify-center py-5" style={{ top: 'var(--nav-h)', height: 'calc(100svh - var(--nav-h))' }}>
        <div className="product-shot relative w-full sm:max-w-[640px] sm:mx-auto" style={{ aspectRatio: `1440 / ${tallest}` }}>
          {steps.map((s, i) => (
            <div
              key={s.shot}
              aria-hidden={i !== active}
              className={`absolute inset-0 transition-opacity duration-300 motion-reduce:transition-none ${i === active ? 'opacity-100' : 'opacity-0'}`}
            >
              <ShotImage shot={s.shot} locale={locale} sizes="(min-width: 640px) 640px, 92vw" />
            </div>
          ))}
        </div>

        {/* Every step listed under the screen, the current one open: the panel
            is full height while pinned, so the list fills it with the words
            for each screen. Tapping a step scrolls to it. */}
        <ol className="mt-6 w-full sm:max-w-[640px] sm:mx-auto" aria-live="polite">
          {steps.map((s, i) => {
            const on = i === active
            return (
              <li key={s.shot}>
                <button
                  type="button"
                  onClick={() => goTo(i)}
                  aria-current={on ? 'step' : undefined}
                  aria-label={on ? undefined : `${l.goTo} ${s.title}`}
                  className={`feature-step w-full text-start py-3 ps-4 pe-2 ${on ? 'is-active' : ''}`}
                >
                  <span className="block font-semibold leading-snug" style={{ fontSize: 'clamp(16px, 4.2vw, 19px)' }}>{s.title}</span>
                  <span className={`grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none ${on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                    <span className="overflow-hidden">
                      <span className="block pt-1 text-sm sm:text-[15px] leading-relaxed">{s.text}</span>
                    </span>
                  </span>
                </button>
              </li>
            )
          })}
        </ol>

        <p className="mt-4 text-center text-xs text-faint" style={{ visibility: active < n - 1 ? 'visible' : 'hidden' }}>{l.hint}</p>
      </div>
    </div>
  )
}

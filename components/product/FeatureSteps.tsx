'use client'

import { useEffect, useRef, useState } from 'react'
import type { Locale } from '@/lib/i18n'
import { shotSources, type ShotKey } from '@/lib/product/shots'
import { ShotImage } from './ProductShot'

export interface FeatureStep {
  title: string
  text: string
  shot: ShotKey
}

/**
 * A few steps and the real screen for each one, told as a scroll story: the
 * block stays pinned under the navbar while the visitor scrolls, and each
 * stretch of scrolling moves to the next step and its screen. When the last
 * step is reached the page carries on to the next section. Clicking or
 * tapping a step jumps to it. The screens of a block are captured at the
 * same window size, so they all fill one frame exactly; switching steps
 * never moves or resizes anything.
 *
 * Phones and tablets show the screen on top with every step listed below it,
 * the current one open. Laptops and larger show the steps beside the screen.
 */
export default function FeatureSteps({ steps, locale, flip = false }: {
  /** Stable name for this block (kept for callers; the story needs no ids). */
  id: string
  steps: FeatureStep[]
  locale: Locale
  flip?: boolean
}) {
  // The frame takes the block's screen shape (they share one; the tallest wins if not).
  const tallest = Math.max(...steps.map((s) => shotSources(s.shot, locale).height))
  return (
    <>
      <StepStory steps={steps} locale={locale} tallest={tallest} layout="stacked" />
      <StepStory steps={steps} locale={locale} tallest={tallest} layout="side" flip={flip} />
    </>
  )
}

const STORY_LABELS: Record<Locale, { hint: string; goTo: string }> = {
  en: { hint: 'Scroll to see more', goTo: 'Show' },
  ar: { hint: 'مرّر لرؤية المزيد', goTo: 'عرض' },
}

/** How much page scrolling each step gets, as a share of the screen height. */
const STEP_SCROLL = 0.6

type Box = { panel: number; vh: number; nav: number }

/**
 * The block pins under the navbar and scrolling moves through the steps. The
 * outer box is as tall as the pinned panel plus STEP_SCROLL screens per step,
 * so the page keeps its normal scroll and nothing is hijacked.
 *
 * layout "stacked" (below lg): the screen on top, the list of steps below it.
 * layout "side" (lg and up): the steps beside the screen. If a laptop window
 * is too short to show the whole panel, it does not pin; the steps then
 * switch on click instead, so nothing is ever cut off.
 */
function StepStory({ steps, locale, tallest, layout, flip = false }: {
  steps: FeatureStep[]
  locale: Locale
  tallest: number
  layout: 'stacked' | 'side'
  flip?: boolean
}) {
  const [active, setActive] = useState(0)
  // Measured on the client: the panel's steady height (as tall as its longest
  // step makes it), the window height and the navbar height. Until then the
  // story falls back to a full-screen panel.
  const [box, setBox] = useState<Box | null>(null)
  const boxRef = useRef<Box | null>(null)
  const outer = useRef<HTMLDivElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const l = STORY_LABELS[locale]
  const n = steps.length
  const side = layout === 'side'

  // Where the panel pins: centred in the space under the navbar, never under it.
  const pinTop = (b: Box) => Math.max(b.nav + 12, b.nav + (b.vh - b.nav - b.panel) / 2)
  // Side layout only pins when the whole panel fits on screen.
  const pins = (b: Box | null) => !side || !b || b.panel <= b.vh - b.nav - 24

  useEffect(() => {
    const el = outer.current
    const p = panel.current
    if (!el || !p) return
    const root = document.documentElement
    const navPx = () => {
      const v = getComputedStyle(root).getPropertyValue('--nav-h').trim()
      return v.endsWith('rem') ? parseFloat(v) * parseFloat(getComputedStyle(root).fontSize) : parseFloat(v) || 64
    }
    // The open step's text grows while the previous one shrinks, so the
    // stacked panel's own height wobbles; its steady height counts the longest text.
    const measure = () => {
      if (!p.offsetParent) return // this layout is hidden at the current width
      const slots = Array.from(p.querySelectorAll<HTMLElement>('[data-step-text]'))
      const open = slots.reduce((sum, s) => sum + s.offsetHeight, 0)
      const longest = Math.max(0, ...slots.map((s) => (s.firstElementChild as HTMLElement | null)?.scrollHeight ?? 0))
      const steady = Math.ceil(p.offsetHeight - open + longest)
      const next = { panel: steady, vh: window.innerHeight, nav: navPx() }
      const old = boxRef.current
      if (old && old.panel === next.panel && old.vh === next.vh && old.nav === next.nav) return
      boxRef.current = next
      setBox(next)
    }
    let frame = 0
    const update = () => {
      frame = 0
      if (!p.offsetParent) return
      const b = boxRef.current ?? { panel: p.offsetHeight, vh: window.innerHeight, nav: navPx() }
      if (!pins(b)) return
      const travel = b.vh * STEP_SCROLL * n
      const progress = (pinTop(b) - el.getBoundingClientRect().top) / travel
      setActive(Math.min(n - 1, Math.max(0, Math.floor(progress * n))))
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    const onResize = () => { measure(); onScroll() }
    measure()
    update()
    const ro = new ResizeObserver(() => { measure(); onScroll() })
    ro.observe(p)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    return () => {
      ro.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      if (frame) cancelAnimationFrame(frame)
    }
    // pins depends only on `side`, which never changes for a mounted story.
  }, [n])

  const pinned = pins(box)

  const goTo = (i: number) => {
    const el = outer.current
    if (!el || !box || !pinned) { setActive(i); return }
    const top = el.getBoundingClientRect().top + window.scrollY
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: top - pinTop(box) + box.vh * STEP_SCROLL * (i + 0.5), behavior: reduce ? 'auto' : 'smooth' })
  }

  // The outer box is the panel plus STEP_SCROLL screens per step, so the
  // panel starts right under the section title and the next section follows
  // right after the last step: no empty screen before or after.
  const outerHeight = !pinned
    ? undefined
    : box
      ? `${box.panel + box.vh * STEP_SCROLL * n}px`
      : `calc(100svh - var(--nav-h) + ${n * STEP_SCROLL * 100}svh)`

  const frame = (sizes: string, className: string) => (
    <div className={`product-shot relative w-full ${className}`} style={{ aspectRatio: `1440 / ${tallest}` }}>
      {steps.map((s, i) => (
        <div
          key={s.shot}
          aria-hidden={i !== active}
          className={`absolute inset-0 transition-opacity duration-300 motion-reduce:transition-none ${i === active ? 'opacity-100' : 'opacity-0'}`}
        >
          <ShotImage shot={s.shot} locale={locale} sizes={sizes} />
        </div>
      ))}
    </div>
  )

  const hint = (
    <p className="mt-3 text-xs text-faint" style={{ visibility: pinned && active < n - 1 ? 'visible' : 'hidden' }}>{l.hint}</p>
  )

  return (
    <div ref={outer} className={`${side ? 'hidden lg:block' : 'lg:hidden'} relative`} style={{ height: outerHeight }}>
      <div
        className={pinned ? 'sticky' : undefined}
        style={pinned ? { top: box ? `${pinTop(box)}px` : 'var(--nav-h)', minHeight: box ? `${box.panel}px` : undefined } : undefined}
      >
        {side ? (
          <div
            ref={panel}
            className={`grid ${flip ? 'grid-cols-[minmax(0,7fr)_minmax(0,5fr)]' : 'grid-cols-[minmax(0,5fr)_minmax(0,7fr)]'} gap-14 items-center`}
          >
            <div className={flip ? 'order-2' : 'order-1'}>
              <ol className="feature-steps-side flex flex-col" aria-live="polite">
                {steps.map((s, i) => {
                  const on = i === active
                  return (
                    <li key={s.shot}>
                      <button
                        type="button"
                        onClick={() => goTo(i)}
                        aria-current={on ? 'step' : undefined}
                        aria-label={on ? undefined : `${l.goTo} ${s.title}`}
                        className={`feature-step w-full text-start py-5 ps-6 pe-2 ${on ? 'is-active' : ''}`}
                      >
                        <span className="block font-semibold leading-snug mb-1.5" style={{ fontSize: 'clamp(17px, 1.6vw, 20px)' }}>{s.title}</span>
                        <span className="block leading-relaxed text-[15px]">{s.text}</span>
                      </button>
                    </li>
                  )
                })}
              </ol>
              <div className="ps-6">{hint}</div>
            </div>
            <div className={`min-w-0 ${flip ? 'order-1' : 'order-2'}`}>
              {frame('(min-width: 1024px) 700px, 92vw', '')}
            </div>
          </div>
        ) : (
          <div ref={panel}>
            {frame('(min-width: 640px) 640px, 92vw', 'sm:max-w-[640px] sm:mx-auto')}

            {/* Every step listed under the screen, the current one open, so the
                words for each screen sit right below it. Tapping a step scrolls to it. */}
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
                      <span data-step-text className={`grid overflow-hidden transition-[grid-template-rows] duration-300 motion-reduce:transition-none ${on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                        <span className="block min-h-0 pt-1 text-sm sm:text-[15px] leading-relaxed">{s.text}</span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ol>

            <div className="text-center">{hint}</div>
          </div>
        )}
      </div>
    </div>
  )
}

import { useEffect, useRef, type CSSProperties } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Briefcase, Code2 } from 'lucide-react'
import { Audience } from '../types/audience'
import { gateOptions } from '../data/audiences'
import { profile } from '../data/profile'
import { accentPalettes } from '../data/theme'
import { DEFAULT_AUDIENCE } from '../lib/audience'
import { FOCUSABLE, lockBodyScroll, wrapFocus } from '../lib/dom'
import { useAudience } from '../hooks/useAudience'

const icons = { [Audience.Client]: Code2, [Audience.Hiring]: Briefcase } as const

/** Each option previews its own view's accent, whatever the page behind is showing. */
const optionAccent = (audience: Audience) =>
  ({
    '--opt': accentPalettes[audience].signal,
    '--opt-soft': accentPalettes[audience].signalSoft,
  }) as CSSProperties

/**
 * First-visit question: is the visitor here to get something built, or to hire?
 * The answer picks the view and is remembered. Escape and "Just looking around"
 * open the default (project) view.
 */
export function WelcomeGate() {
  const { needsChoice, choose } = useAudience()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!needsChoice) return
    const restoreScroll = lockBodyScroll()
    // Focus the dialog itself, not an option, so neither answer looks pre-selected.
    ref.current?.focus({ preventScroll: true })

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        choose(DEFAULT_AUDIENCE)
        return
      }
      if (ref.current) wrapFocus(e, [...ref.current.querySelectorAll<HTMLElement>(FOCUSABLE)], document.activeElement)
    }
    document.addEventListener('keydown', onKey)
    return () => {
      restoreScroll()
      document.removeEventListener('keydown', onKey)
    }
  }, [needsChoice, choose])

  return (
    <AnimatePresence>
      {needsChoice && (
        <motion.div
          key="welcome-gate"
          className="fixed inset-0 z-[80] overflow-y-auto overscroll-contain bg-[rgb(5_5_7/0.82)] backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <div aria-hidden="true" className="hero-grid pointer-events-none fixed inset-0 opacity-60" />
          {/* min-h-full + flex centring keeps the top reachable when the card is taller than the screen */}
          <div className="flex min-h-full items-center justify-center p-3 sm:p-6">
            <motion.div
              ref={ref}
              role="dialog"
              aria-modal="true"
              aria-labelledby="gate-title"
              aria-describedby="gate-desc"
              tabIndex={-1}
              className="surface edge-signal relative w-full max-w-[44rem] overflow-hidden rounded-[var(--radius-xl)] bg-bg-raised px-4 py-7 outline-none sm:px-10 sm:py-11"
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
            >
              <div
                aria-hidden="true"
                className="glow absolute -top-40 left-1/2 -z-10 size-[30rem] -translate-x-1/2 [--glow-a:20%]"
              />

              <div className="flex flex-col items-center text-center">
                <div className="relative grid size-[4.75rem] place-items-center sm:size-[5.5rem]">
                  <span
                    aria-hidden="true"
                    className="orbit absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,var(--color-signal),transparent_35%,var(--color-ice)_60%,transparent_85%,var(--color-signal))] opacity-80"
                  />
                  <img
                    src={profile.avatar}
                    alt={`Photo of ${profile.name}`}
                    width={80}
                    height={80}
                    decoding="async"
                    className="relative size-[4.25rem] rounded-full border-2 border-bg-raised object-cover sm:size-20"
                  />
                </div>
                <p className="label mt-5">{profile.name} · Full-stack software engineer</p>
                <h2
                  id="gate-title"
                  className="mt-4 font-display text-[clamp(1.75rem,1.2rem+2.2vw,2.6rem)] leading-[1.05] tracking-[-0.035em] text-fg"
                >
                  Hi, I’m {profile.shortName}. <span className="text-accent-gradient block">What brings you here?</span>
                </h2>
                <p id="gate-desc" className="mt-3 max-w-[40ch] text-pretty text-fg-muted">
                  Pick one, and I’ll show you what matters most to you.
                </p>
              </div>

              <div className="mt-7 grid gap-3 sm:mt-8 sm:grid-cols-2">
                {gateOptions.map(({ audience, title, body, action }) => {
                  const Icon = icons[audience]
                  return (
                    <button
                      key={audience}
                      type="button"
                      onClick={() => choose(audience)}
                      style={optionAccent(audience)}
                      className="group relative flex flex-col items-start gap-2.5 overflow-hidden rounded-[var(--radius-lg)] border border-line-strong bg-white/[0.025] p-4 text-left sm:gap-3 sm:p-5 transition-[border-color,background-color,transform] duration-300 hover:-translate-y-0.5 hover:border-[var(--opt)] hover:bg-white/[0.045] focus-visible:border-[var(--opt)]"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-16 -right-16 size-40 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--opt)_22%,transparent),transparent)] opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                      />
                      <span className="grid size-10 place-items-center rounded-xl border border-[color-mix(in_oklab,var(--opt)_35%,transparent)] bg-[color-mix(in_oklab,var(--opt)_12%,transparent)] text-[var(--opt-soft)]">
                        <Icon className="size-[18px]" aria-hidden="true" />
                      </span>
                      <span className="font-display text-[1.2rem] leading-snug font-semibold tracking-[-0.02em] text-fg">
                        {title}
                      </span>
                      <span className="text-[0.92rem] leading-relaxed text-pretty text-fg-muted">{body}</span>
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-1 text-sm font-semibold text-[var(--opt-soft)]">
                        {action}
                        <ArrowRight
                          className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </span>
                    </button>
                  )
                })}
              </div>

              <div className="mt-6 text-center">
                <button
                  type="button"
                  onClick={() => choose(DEFAULT_AUDIENCE)}
                  className="inline-flex min-h-10 items-center px-3 text-sm text-fg-subtle underline-offset-4 transition-colors hover:text-fg hover:underline"
                >
                  Just looking around
                </button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

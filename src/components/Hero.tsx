import type { CSSProperties, PointerEvent } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { ArrowDown, ArrowRight, Bot, Download, LayoutDashboard, RefreshCw, Truck } from 'lucide-react'
import { Audience, SectionId, type CallToAction } from '../types/audience'
import { profile } from '../data/profile'
import type { AccentPalette } from '../data/theme'
import { highlightSegments } from '../lib/text'
import { spotlight } from '../hooks/useSpotlight'
import { useAudience } from '../hooks/useAudience'
import { ButtonLink } from './ui/Button'
import { CountUp } from './ui/CountUp'
import { HeroVisual } from './HeroVisual'

const delay = (ms: number) => ({ '--intro-delay': `${ms}ms` }) as CSSProperties

const capabilities = [
  {
    title: 'Sync orders & stock',
    body: 'Orders and inventory kept in step across every selling channel.',
    Icon: RefreshCw,
    tags: ['Shopify', 'WooCommerce', 'Daraz', 'Splendid'],
  },
  {
    title: 'Ship with 20+ couriers',
    body: 'Booking, tracking and notifications through local couriers.',
    Icon: Truck,
    tags: ['TCS', 'Leopards', 'PostEx', '+ more'],
  },
  {
    title: 'ERP frontends',
    body: 'Accounting, customs-clearing and tailoring ERPs — with role-based permissions.',
    Icon: LayoutDashboard,
    tags: ['Angular', 'React', 'POS', 'RBAC'],
  },
  {
    title: 'AI on real data',
    body: 'Natural-language reporting and agents that act on instructions.',
    Icon: Bot,
    tags: ['OpenAI API', 'Agents'],
    ai: true,
  },
]

/** Decorative route line: a shipment-style path between nodes, drawn once on load. */
function RouteLine({ palette }: { palette: AccentPalette }) {
  const d = 'M20 300 C 120 300, 140 180, 250 180 S 380 250, 470 120 S 600 40, 700 60'
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 720 340"
      fill="none"
      className="pointer-events-none absolute -top-6 right-[-6rem] hidden w-[46rem] max-w-none opacity-70 lg:block"
    >
      <defs>
        <linearGradient id="route-stroke" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={palette.signal} stopOpacity="0" />
          <stop offset="35%" stopColor={palette.signal} stopOpacity="0.55" />
          <stop offset="100%" stopColor={palette.ice} stopOpacity="0.35" />
        </linearGradient>
      </defs>
      <path d={d} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
      <path d={d} stroke="url(#route-stroke)" strokeWidth="1.5" strokeDasharray="1200" strokeDashoffset="1200" className="route-draw" />
      {[
        [250, 180],
        [470, 120],
        [700, 60],
      ].map(([cx, cy], i) => (
        <g key={i} className="intro" style={delay(900 + i * 220)}>
          <circle cx={cx} cy={cy} r="10" fill={palette.signal} fillOpacity="0.08" />
          <circle cx={cx} cy={cy} r="3.5" fill={i === 2 ? palette.ice : palette.signal} />
        </g>
      ))}
    </svg>
  )
}

/** Arrow or download icon that matches where a call to action goes. */
function CtaIcon({ cta }: { cta: CallToAction }) {
  const down = cta.download || cta.href === `#${SectionId.Work}`
  const Icon = cta.download ? Download : down ? ArrowDown : ArrowRight
  return (
    <Icon
      className={`size-4 transition-transform ${down ? 'group-hover:translate-y-0.5' : 'group-hover:translate-x-0.5'}`}
      aria-hidden="true"
    />
  )
}

/** Splits a line into words that rise into place one after another. */
function Words({ text, start }: { text: string; start: number }) {
  return (
    <>
      {text.split(' ').map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.1em] align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: '110%', rotate: 4 }}
            animate={{ y: 0, rotate: 0 }}
            transition={{ duration: 1, ease: [0.25, 1, 0.5, 1], delay: start + i * 0.08 }}
          >
            {w}
          </motion.span>
          {'\u00a0'}
        </span>
      ))}
    </>
  )
}

export function Hero() {
  const { audience, config, palette } = useAudience()
  const { hero } = config

  // Pointer parallax for the light behind the headline.
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 40, damping: 20 })
  const sy = useSpring(my, { stiffness: 40, damping: 20 })
  const glowX = useTransform(sx, (v) => v * 60)
  const glowY = useTransform(sy, (v) => v * 40)
  const counterX = useTransform(sx, (v) => v * -50)
  const counterY = useTransform(sy, (v) => v * -30)
  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return
    mx.set(e.clientX / window.innerWidth - 0.5)
    my.set(e.clientY / window.innerHeight - 0.5)
  }

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      onPointerMove={onMove}
      className="relative isolate overflow-hidden pt-[calc(var(--header-h)+3rem)] pb-20 md:pt-[calc(var(--header-h)+3.5rem)] md:pb-28"
    >
      {/* Atmosphere: engineering grid, column guides inside the content width, one accent light */}
      <div aria-hidden="true" className="hero-grid absolute inset-0 -z-10" />
      <div aria-hidden="true" className="container-page absolute inset-x-0 top-0 -z-10 h-full">
        <div className="column-guides h-full w-full border-x border-white/[0.04]" />
      </div>
      <motion.div aria-hidden="true" style={{ x: glowX, y: glowY }} className="absolute -top-40 right-[-10%] -z-10 h-[42rem] w-[60rem]">
        <div className="aurora glow size-full [--glow-a:18%]" />
      </motion.div>
      <motion.div
        aria-hidden="true"
        style={{ x: counterX, y: counterY }}
        className="glow glow-ice absolute top-[30%] left-[-15%] -z-10 h-[30rem] w-[40rem] [--glow-a:7%]"
      />

      <div className="container-page relative">
        <RouteLine palette={palette} />

        {/* Status row */}
        <div className="intro flex flex-wrap items-center justify-between gap-4" style={delay(0)}>
          <p className="inline-flex max-w-full items-center gap-3 rounded-full border border-line-strong bg-bg/60 py-1.5 pr-4 pl-2 text-sm text-fg-muted backdrop-blur">
            <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-signal/[0.12] px-2.5 py-0.5 font-mono text-[0.68rem] tracking-[0.1em] text-signal-soft uppercase">
              <span aria-hidden="true" className="live-dot size-1.5 rounded-full bg-signal" />
              {hero.badge}
            </span>
            <span className="min-w-0">{hero.status}</span>
          </p>
          <p className="label hidden md:block">
            {profile.location} <span className="text-fg-subtle/60">/</span> {profile.timezone}
          </p>
        </div>

        {/* Headline, value and actions | illustration */}
        <div className="mt-10 grid items-center gap-14 md:mt-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            {/* Keyed so the words rise again when the view changes */}
            <h1 key={audience} id="hero-title">
              <span
                className="intro mb-5 block font-mono text-xs font-normal tracking-[0.04em] text-fg-muted sm:text-sm md:mb-6 md:text-base"
                style={delay(80)}
              >
                {profile.name} <span className="text-fg-subtle">—</span> Full-stack software engineer
              </span>
              <span className="block font-display text-[clamp(2.5rem,0.9rem+4.6vw,5.4rem)] leading-[0.98] tracking-[-0.04em] text-fg">
                <Words text={hero.title} start={0.15} />
                <motion.span
                  className="relative inline-block whitespace-nowrap"
                  initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ duration: 1, ease: [0.25, 1, 0.5, 1], delay: 0.55 }}
                >
                  <span className="text-accent-gradient">{hero.accent}</span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 300 24"
                    preserveAspectRatio="none"
                    className="absolute -bottom-[0.12em] left-0 h-[0.16em] w-[96%] overflow-visible text-signal"
                  >
                    <path
                      d="M3 16 C 60 6, 140 4, 200 9 S 280 18, 297 8"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="5"
                      strokeLinecap="round"
                      pathLength="1"
                      strokeDasharray="1"
                      strokeDashoffset="1"
                      className="underline-draw"
                    />
                  </svg>
                </motion.span>
              </span>
            </h1>

            <div className="intro mt-10" style={delay(380)}>
              <p className="text-lead max-w-[46ch] text-pretty text-fg-muted">
                {highlightSegments(hero.lead, hero.leadHighlights).map((seg, i) =>
                  seg.highlight ? (
                    <span key={i} className="text-fg">
                      {seg.text}
                    </span>
                  ) : (
                    seg.text
                  ),
                )}
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <ButtonLink href={hero.primary.href} download={hero.primary.download || undefined} size="lg">
                  {hero.primary.label}
                  <CtaIcon cta={hero.primary} />
                </ButtonLink>
                <ButtonLink href={hero.secondary.href} download={hero.secondary.download || undefined} variant="secondary" size="lg">
                  {hero.secondary.label}
                  <CtaIcon cta={hero.secondary} />
                </ButtonLink>
              </div>
            </div>
          </div>

          <div className="intro lg:col-span-5" style={delay(520)}>
            <HeroVisual audience={audience} />
          </div>
        </div>

        {/* Proof */}
        <dl className="intro mt-16 grid grid-cols-2 border-y border-line md:mt-20 lg:grid-cols-4" style={delay(600)}>
          {hero.stats.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col gap-2 py-6 ${i % 2 === 1 ? 'border-l border-line pl-6' : 'pr-6'} ${
                i < 2 ? 'border-b border-line lg:border-b-0' : ''
              } ${i > 0 ? 'lg:border-l lg:pl-6' : ''}`}
            >
              <dt className="text-sm leading-snug text-fg-muted">{s.label}</dt>
              <dd className="order-first font-display text-[2.4rem] leading-none font-semibold tracking-[-0.04em] text-fg sm:text-5xl">
                <CountUp value={s.value} />
              </dd>
            </div>
          ))}
        </dl>

        {audience === Audience.Hiring && (
          <ul
            className="intro mt-10 grid gap-px overflow-hidden rounded-[var(--radius-xl)] border border-line bg-line shadow-[var(--shadow-card)] sm:grid-cols-2 lg:grid-cols-4"
            style={delay(680)}
          >
            {capabilities.map(({ title, body, Icon, tags, ai }, i) => (
              <li
                key={title}
                onPointerMove={spotlight}
                className="spotlight group relative flex flex-col bg-bg-raised p-6 transition-colors duration-500 hover:bg-surface sm:p-7"
              >
                {/* Hover: signal hairline + soft corner light */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-6 top-0 h-px scale-x-0 bg-gradient-to-r from-transparent to-transparent transition-transform duration-500 ease-[var(--ease-out-quart)] group-hover:scale-x-100 ${
                    ai ? 'via-ice' : 'via-signal'
                  }`}
                />
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-16 -right-16 size-40 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${
                    ai ? 'glow glow-ice [--glow-a:14%]' : 'glow [--glow-a:14%]'
                  }`}
                />

                <div className="relative flex items-center justify-between">
                  <span
                    className={`grid size-10 place-items-center rounded-xl border transition-[background-color,transform] duration-500 group-hover:-rotate-6 group-hover:scale-110 ${
                      ai
                        ? 'border-ice/25 bg-ice/[0.07] text-ice'
                        : 'border-signal/25 bg-signal/[0.08] text-signal-soft group-hover:bg-signal/[0.14]'
                    }`}
                  >
                    <Icon className="size-[18px]" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[0.68rem] tracking-[0.12em] text-fg-subtle">{String(i + 1).padStart(2, '0')}</span>
                </div>

                <p className="relative mt-6 font-display text-[1.2rem] leading-snug font-semibold tracking-[-0.02em] text-fg">{title}</p>
                <p className="relative mt-2 text-[0.95rem] leading-relaxed text-pretty text-fg-muted">{body}</p>

                <ul className="relative mt-auto flex flex-wrap gap-1.5 pt-6" aria-label={`${title}: examples`}>
                  {tags.map((t) => (
                    <li
                      key={t}
                      className={`rounded-md border px-2 py-0.5 font-mono text-[0.68rem] ${
                        ai ? 'border-ice/20 bg-ice/[0.05] text-ice/90' : 'border-line bg-white/[0.025] text-fg-muted'
                      }`}
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

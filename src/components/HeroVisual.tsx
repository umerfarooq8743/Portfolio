import type { CSSProperties } from 'react'
import { Bot, RefreshCw } from 'lucide-react'
import { Audience } from '../types/audience'

/*
 * Hero illustrations. Like the project sketches, they are labelled
 * "Illustrative" and use sample values, so they can't be mistaken for real
 * client data or screenshots.
 */

type RowTone = 'new' | 'ok' | 'transit'

const rowTones: Record<RowTone, string> = {
  new: 'bg-signal/[0.14] text-signal-soft ring-signal/30',
  ok: 'bg-ok/[0.1] text-ok ring-ok/25',
  transit: 'bg-ice/[0.1] text-ice ring-ice/25',
}

const kpis = [
  { label: 'New', value: '248' },
  { label: 'Booked', value: '231' },
  { label: 'COD matched', value: '98%' },
]

const orders: { id: string; route: string; status: string; tone: RowTone; fresh?: boolean }[] = [
  { id: '#10424', route: 'Multan · BlueEx', status: 'New', tone: 'new', fresh: true },
  { id: '#10421', route: 'Lahore · TCS', status: 'Delivered', tone: 'ok' },
  { id: '#10422', route: 'Karachi · Leopards', status: 'In transit', tone: 'transit' },
]

const syncTargets = ['Shopify', 'Daraz', 'ERP']

function IllustrativeTag() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-2 py-0.5 font-mono text-[0.6rem] tracking-[0.12em] text-fg-subtle uppercase">
      <span aria-hidden="true" className="live-dot size-1.5 rounded-full bg-ok" />
      Live · Illustrative
    </span>
  )
}

/** Order dashboard, WhatsApp AI agent and channel sync: what a client gets. */
function ClientVisual() {
  return (
    <div
      role="img"
      aria-label="Illustrative order dashboard with a WhatsApp AI agent confirming an order and Shopify, Daraz and ERP kept in sync (sample data)"
      className="relative mx-auto w-full max-w-[34rem] pb-24 sm:pb-16"
    >
      <div aria-hidden="true" className="surface relative overflow-hidden rounded-[var(--radius-xl)] bg-bg-raised p-5 sm:p-6">
        <div aria-hidden="true" className="scan-beam pointer-events-none absolute inset-x-0 top-0 h-1/3" />
        <div className="flex items-center justify-between gap-3">
          <p className="font-display text-[1.05rem] font-semibold tracking-[-0.01em] text-fg">Orders · Today</p>
          <IllustrativeTag />
        </div>
        <dl className="mt-5 grid grid-cols-3 gap-2">
          {kpis.map((k) => (
            <div key={k.label} className="rounded-[var(--radius-md)] border border-line bg-white/[0.02] px-3 py-2.5">
              <dt className="font-mono text-[0.55rem] leading-tight tracking-[0.08em] text-fg-subtle uppercase sm:text-[0.6rem] sm:tracking-[0.1em]">
                {k.label}
              </dt>
              <dd className="order-first font-display text-[1.45rem] leading-tight font-semibold tracking-[-0.03em] text-fg">
                {k.value}
              </dd>
            </div>
          ))}
        </dl>
        <ul className="mt-4 space-y-1.5">
          {orders.map((o) => (
            <li
              key={o.id}
              className={`flex items-center gap-3 rounded-[var(--radius-sm)] border border-line px-3 py-2 ${o.fresh ? 'row-in' : ''}`}
            >
              <span className="font-mono text-[0.72rem] text-fg">{o.id}</span>
              <span className="min-w-0 flex-1 truncate text-[0.8rem] text-fg-muted">{o.route}</span>
              <span className={`shrink-0 rounded-full px-2 py-px font-mono text-[0.62rem] ring-1 ring-inset ${rowTones[o.tone]}`}>
                {o.status}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* WhatsApp agent */}
      <div
        aria-hidden="true"
        className="float-y surface absolute bottom-0 left-0 w-[15.5rem] rounded-[var(--radius-lg)] bg-surface p-3.5 shadow-[var(--shadow-lift)] sm:-left-6"
      >
        <p className="flex items-center gap-2 font-mono text-[0.6rem] tracking-[0.12em] text-fg-subtle uppercase">
          <Bot className="size-3.5 text-ice" aria-hidden="true" />
          AI agent · WhatsApp
        </p>
        <p className="mt-2.5 w-fit rounded-xl rounded-tl-sm bg-white/[0.06] px-3 py-1.5 text-[0.78rem] text-fg">
          Haan, order confirm hai
        </p>
        <p className="mt-1.5 ml-auto w-fit max-w-[92%] rounded-xl rounded-tr-sm bg-signal/[0.16] px-3 py-1.5 text-[0.78rem] text-pretty text-fg">
          Order #10424 confirmed. Booked with the fastest courier.
        </p>
        <p className="typing-dots mt-2 flex gap-1 pl-1 text-fg-subtle">
          <i />
          <i />
          <i />
        </p>
      </div>

      {/* Channel sync */}
      <div
        aria-hidden="true"
        className="surface absolute right-0 bottom-6 w-[12.5rem] rounded-[var(--radius-lg)] bg-surface p-3.5 shadow-[var(--shadow-lift)] sm:-right-5 sm:bottom-2"
      >
        <p className="flex items-center gap-2 font-mono text-[0.6rem] tracking-[0.12em] text-signal-soft uppercase">
          <RefreshCw className="size-3.5" aria-hidden="true" />
          Sync
        </p>
        <ul className="mt-2.5 space-y-2">
          {syncTargets.map((t, i) => (
            <li key={t} className="flex items-center gap-2.5 text-[0.75rem] text-fg-muted">
              <span className="w-14 shrink-0">{t}</span>
              <span className="relative h-px flex-1 bg-white/10">
                <span
                  className="flow-dot absolute -top-[2.5px] size-1.5 rounded-full bg-signal shadow-[0_0_8px_var(--color-signal)]"
                  style={{ '--flow-delay': `${i * 0.45}s` } as CSSProperties}
                />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/* ---------- hiring: a profile written as code ---------- */

type Token = [text: string, kind?: 'key' | 'str' | 'kw' | 'mute']

const tokenColor: Record<NonNullable<Token[1]>, string> = {
  key: 'text-ice',
  str: 'text-signal-soft',
  kw: 'text-[#c792ea]',
  mute: 'text-fg-subtle',
}

const list = (items: string[]): Token[] =>
  items.flatMap((item, i) => [[`"${item}"`, 'str'] as Token, ...(i < items.length - 1 ? [[', '] as Token] : [])])

const codeLines: Token[][] = [
  [['// profile.ts', 'mute']],
  [['const ', 'kw'], ['umer = {']],
  [['  role', 'key'], [': '], ['"Full-stack engineer"', 'str'], [',']],
  [['  core', 'key'], [': ['], ...list(['Angular', 'Node.js', 'MongoDB']), ['],']],
  [['  also', 'key'], [': ['], ...list(['React', 'PostgreSQL', '.NET']), ['],']],
  [['  shipped', 'key'], [': ['], ...list(['WinqoHub', 'Splendid Accounts']), ['],']],
  [['  ai', 'key'], [': '], ['"Agents on live business data"', 'str'], [',']],
  [['  where', 'key'], [': '], ['"Karachi · hybrid · remote"', 'str'], [',']],
  [['};']],
]

const lineLength = (line: Token[]) => line.reduce((n, [text]) => n + text.length, 0)

/** The engineer at a glance, typed out line by line. */
function HiringVisual() {
  const lineDelay = 0.32
  return (
    <figure
      role="img"
      aria-label="Code card summarising Umer: full-stack engineer; core Angular, Node.js and MongoDB; also React, PostgreSQL and .NET; shipped WinqoHub and Splendid Accounts; AI agents on live business data; Karachi, hybrid or remote"
      className="surface relative mx-auto w-full max-w-[34rem] overflow-hidden rounded-[var(--radius-xl)] bg-bg-raised"
    >
      <div aria-hidden="true" className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="size-2.5 rounded-full bg-[#ff5f57]/80" />
        <span className="size-2.5 rounded-full bg-[#febc2e]/80" />
        <span className="size-2.5 rounded-full bg-[#28c840]/80" />
        <span className="ml-3 font-mono text-[0.7rem] text-fg-subtle">profile.ts</span>
      </div>
      <div aria-hidden="true" className="scan-beam pointer-events-none absolute inset-x-0 top-0 h-1/3" />
      <pre
        aria-hidden="true"
        className="overflow-x-auto px-4 py-5 font-mono text-[0.74rem] leading-[1.75] text-fg sm:px-5 sm:text-[0.8rem]"
      >
        {codeLines.map((line, i) => (
          <span
            key={i}
            className="type-line block w-fit whitespace-pre"
            style={{ '--steps': lineLength(line), '--line-delay': `${0.3 + i * lineDelay}s` } as CSSProperties}
          >
            {line.map(([text, kind], j) => (
              <span key={j} className={kind ? tokenColor[kind] : undefined}>
                {text}
              </span>
            ))}
          </span>
        ))}
        <span
          className="type-line mt-3 block w-fit whitespace-pre"
          style={{ '--steps': 16, '--line-delay': `${0.3 + codeLines.length * lineDelay}s` } as CSSProperties}
        >
          <span className="text-ok">$</span> npm run hire
          <span className="caret ml-1 inline-block h-[1.05em] w-[0.55em] translate-y-[0.15em] bg-signal" />
        </span>
      </pre>
    </figure>
  )
}

/** The hero illustration for the current audience. */
export function HeroVisual({ audience }: { audience: Audience }) {
  return audience === Audience.Hiring ? <HiringVisual /> : <ClientVisual />
}

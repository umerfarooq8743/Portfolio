import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Copy, Download } from 'lucide-react'
import { profile } from '../data/profile'
import { SectionId } from '../types/audience'
import { mailtoHref } from '../lib/dom'
import { useAudience, useSectionNumber } from '../hooks/useAudience'
import { Reveal } from './ui/Reveal'
import { GitHubIcon, LinkedInIcon } from './ui/BrandIcons'

const channels = [
  { label: 'LinkedIn', handle: 'in/umerfarooq-dev', href: profile.links.linkedin, Icon: LinkedInIcon, note: 'Roles & opportunities' },
  { label: 'GitHub', handle: '@umerfarooq8743', href: profile.links.github, Icon: GitHubIcon, note: 'Code & experiments' },
]

export function Contact() {
  const { contact } = useAudience().config
  const index = useSectionNumber(SectionId.Contact)
  const mailto = mailtoHref(profile.email, contact.subject)
  const [copied, setCopied] = useState<'idle' | 'done' | 'failed'>('idle')
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied('done')
    } catch {
      setCopied('failed')
    }
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied('idle'), 2200)
  }

  return (
    <section id={SectionId.Contact} aria-labelledby="contact-title" className="scroll-mt-20 border-t border-line py-28 md:py-36">
      <div className="container-page">
        <Reveal>
          <div className="surface edge-signal relative isolate overflow-hidden rounded-[var(--radius-xl)] px-6 py-14 sm:px-12 sm:py-20 lg:px-16">
            <div
              aria-hidden="true"
              className="absolute -right-40 -bottom-56 -z-10 size-[38rem] rounded-full glow [--glow-a:22%]"
            />
            <div aria-hidden="true" className="column-guides absolute inset-0 -z-10 opacity-60" />

            <p className="label flex items-center gap-3">
              {index && (
                <>
                  <span className="text-signal-soft">{index}</span>
                  <span aria-hidden="true" className="h-px w-6 bg-line-strong" />
                </>
              )}
              Contact
            </p>

            <h2 id="contact-title" className="mt-8 max-w-[16ch] font-display text-[clamp(2.4rem,1.2rem+4.6vw,5.5rem)] leading-[0.98] font-semibold tracking-[-0.045em] text-fg">
              {contact.title} <span className="text-accent-gradient">{contact.accent}</span>
            </h2>
            <p className="text-lead mt-8 max-w-[52ch] text-pretty text-fg-muted">{contact.intro}</p>

            {/* Email as the primary action */}
            <div className="mt-12 flex flex-col gap-4 border-y border-line py-6 lg:flex-row lg:items-center lg:justify-between">
              <a
                href={mailto}
                className="group min-w-0 font-display text-[clamp(1.15rem,0.7rem+2.2vw,2.4rem)] font-semibold tracking-[-0.03em] break-all text-fg transition-colors hover:text-signal-soft sm:break-normal"
              >
                {profile.email}
                <ArrowUpRight
                  className="ml-2 inline size-[0.8em] align-baseline text-signal transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  aria-hidden="true"
                />
              </a>
              <div className="flex shrink-0 gap-2">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full border border-line-strong bg-white/[0.03] px-5 text-sm font-medium text-fg transition-colors hover:border-white/25 hover:bg-white/[0.07] sm:flex-none"
                >
                  {copied === 'done' ? (
                    <Check className="size-4 text-ok" aria-hidden="true" />
                  ) : (
                    <Copy className="size-4" aria-hidden="true" />
                  )}
                  {copied === 'done' ? 'Copied' : copied === 'failed' ? 'Copy failed' : 'Copy email'}
                </button>
                <a
                  href={mailto}
                  className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-signal px-6 text-sm font-semibold text-signal-ink shadow-signal transition-colors hover:bg-signal-hover sm:flex-none"
                >
                  {contact.primaryLabel}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </div>
            </div>
            <p className="sr-only" aria-live="polite">
              {copied === 'done' ? 'Email address copied to clipboard' : copied === 'failed' ? 'Could not copy email address' : ''}
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {channels.map(({ label, handle, href, Icon, note }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-[var(--radius-md)] border border-line bg-bg/40 p-4 transition-colors hover:border-line-strong hover:bg-white/[0.04]"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-white/[0.03] text-fg">
                    <Icon className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium text-fg">{label}</span>
                    <span className="block text-sm break-words text-fg-muted">{handle}</span>
                    <span className="mt-0.5 block text-xs text-fg-subtle">{note}</span>
                  </span>
                  <ArrowUpRight
                    className="size-5 shrink-0 text-fg-subtle transition-[color,transform] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg"
                    aria-hidden="true"
                  />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ))}
              <a
                href={profile.cv}
                download
                className="group flex items-center gap-4 rounded-[var(--radius-md)] border border-signal/30 bg-signal/[0.06] p-4 transition-colors hover:border-signal/60 hover:bg-signal/[0.1] sm:col-span-2 lg:col-span-1"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-signal text-signal-ink">
                  <Download className="size-5 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-medium text-fg">Download CV</span>
                  <span className="block text-sm text-fg-muted">PDF · 3 pages</span>
                  <span className="mt-0.5 block text-xs text-fg-subtle">
                    {profile.location} · {profile.timezone}
                  </span>
                </span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

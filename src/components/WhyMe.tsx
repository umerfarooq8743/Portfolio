import { Check } from 'lucide-react'
import { SectionId } from '../types/audience'
import { reasons } from '../data/client'
import { SectionHeader } from './ui/SectionHeader'
import { Reveal } from './ui/Reveal'

export function WhyMe() {
  return (
    <section id={SectionId.WhyMe} aria-labelledby="why-me-title" className="scroll-mt-20 border-t border-line py-28 md:py-36">
      <div className="container-page">
        <SectionHeader
          section={SectionId.WhyMe}
          label="Why me"
          id="why-me-title"
          title={
            <>
              Correct <span className="text-accent-gradient">before clever.</span>
            </>
          }
          intro="In software that handles money, stock and appointments, a predictable system beats an elegant one. The hard problems live between systems — that’s where I spend my days."
        />

        <Reveal>
          <ul className="grid gap-px overflow-hidden rounded-[var(--radius-xl)] border border-line bg-line sm:grid-cols-2">
            {reasons.map((reason) => (
              <li key={reason.title} className="flex gap-4 bg-bg-raised p-6 sm:p-8">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-signal/[0.12] text-signal-soft ring-1 ring-signal/30 ring-inset">
                  <Check className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-[1.2rem] leading-snug font-semibold tracking-[-0.02em] text-fg">
                    {reason.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-pretty text-fg-muted">{reason.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

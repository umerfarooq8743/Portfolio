import { SectionId } from '../types/audience'
import { processSteps } from '../data/client'
import { SectionHeader } from './ui/SectionHeader'
import { Reveal } from './ui/Reveal'

export function Process() {
  return (
    <section id={SectionId.Process} aria-labelledby="process-title" className="scroll-mt-20 border-t border-line py-28 md:py-36">
      <div className="container-page">
        <SectionHeader
          section={SectionId.Process}
          label="Process"
          id="process-title"
          title={
            <>
              How we’ll work <span className="text-fg-muted">together.</span>
            </>
          }
          intro="A short, predictable path from the first call to software your team runs every day."
        />

        <div className="relative">
          {/* Connecting line with travelling light (desktop) */}
          <div
            aria-hidden="true"
            className="sweep-line absolute top-[1.375rem] right-[12.5%] left-[12.5%] hidden h-px bg-line-strong lg:block"
          />

          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {processSteps.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 90} className="relative">
                <div className="flex flex-col lg:items-center lg:text-center">
                  <span className="relative grid size-11 place-items-center rounded-full border border-signal/40 bg-bg font-mono text-[0.78rem] text-signal-soft shadow-[0_0_0_6px_var(--color-bg)]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="surface mt-5 w-full rounded-[var(--radius-lg)] p-6 lg:text-left">
                    <h3 className="font-display text-[1.3rem] leading-snug font-semibold tracking-[-0.02em] text-fg">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-pretty text-fg-muted">{step.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

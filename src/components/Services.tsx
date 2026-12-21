import { Bot, Boxes, LayoutDashboard, Plug } from 'lucide-react'
import { SectionId } from '../types/audience'
import { services } from '../data/client'
import { spotlight } from '../hooks/useSpotlight'
import { SectionHeader } from './ui/SectionHeader'
import { Reveal } from './ui/Reveal'
import { Tag } from './ui/Tag'

/** One icon per service, in the order of `services`. */
const icons = [Boxes, Plug, Bot, LayoutDashboard]

export function Services() {
  return (
    <section
      id={SectionId.Services}
      aria-labelledby="services-title"
      className="scroll-mt-20 border-t border-line py-28 md:py-36"
    >
      <div className="container-page">
        <SectionHeader
          section={SectionId.Services}
          label="Services"
          id="services-title"
          title={
            <>
              What I build <span className="text-fg-muted">for you.</span>
            </>
          }
          intro="One engineer who owns the whole thing — data model, APIs, integrations and the screens your team uses every day."
        />

        <ul className="grid gap-4 md:grid-cols-2">
          {services.map((service, i) => {
            const Icon = icons[i % icons.length]
            return (
              <Reveal as="li" key={service.title} delay={i * 70}>
                <article
                  onPointerMove={spotlight}
                  className="surface surface-interactive spotlight group flex h-full flex-col overflow-hidden rounded-[var(--radius-xl)] p-6 hover:-translate-y-1 sm:p-8"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid size-11 place-items-center rounded-xl border border-signal/25 bg-signal/[0.08] text-signal-soft transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[0.68rem] tracking-[0.12em] text-fg-subtle">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-7 font-display text-[1.45rem] leading-snug font-semibold tracking-[-0.025em] text-fg">
                    {service.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-pretty text-fg-muted">{service.body}</p>
                  <ul className="mt-auto flex flex-wrap gap-1.5 pt-7" aria-label={`${service.title}: examples`}>
                    {service.tags.map((t) => (
                      <li key={t}>
                        <Tag>{t}</Tag>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

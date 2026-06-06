import { useNavigate } from 'react-router-dom'
import { Blocks, Key, Cpu, Sparkles, Cloud, Wrench, ArrowUpRight, Smartphone, CircuitBoard } from 'lucide-react'
import { SectionLabel } from '../ui/SectionLabel'
import { Button } from '../ui/Button'
import { FEATURED_SERVICES } from '../../data/services'
import type { Domain } from '../../data/services'
import {
  Expandable,
  ExpandableCard,
  ExpandableCardContent,
  ExpandableContent,
  ExpandableTrigger,
  ExpandableCardHeader,
} from '../ui/expandable'

const DomainIcons: Record<Domain, React.ElementType> = {
  blockchain: Blocks,
  cryptography: Key,
  ai: Cpu,
  quantum: Sparkles,
  saas: Cloud,
  custom: Wrench,
  mobile: Smartphone,
  embedded: CircuitBoard,
}

export default function FeaturedServices() {
  const navigate = useNavigate()

  return (
    <section className="bg-surface-ground section-gap border-b-2 border-neutral-300/40 content-visibility-auto">
      <div className="container-page">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <SectionLabel>Services</SectionLabel>
            <h2
              className="font-heading font-extrabold text-ink"
              style={{
                fontSize: 'clamp(40px, 5vw, 72px)',
                lineHeight: '0.92',
                letterSpacing: '-0.035em',
                maxWidth: '14ch',
              }}
            >
              What We Build For You.
            </h2>
          </div>
          <Button href="/services" variant="ghost-light">
            All Services →
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mt-12">
          {FEATURED_SERVICES.map((service) => {
            const Icon = DomainIcons[service.domain]
            return (
              <div key={service.slug} className="flex items-start w-full">
                <Expandable expandDirection="vertical" expandBehavior="push" initialDelay={0}>
                  {({ isExpanded }) => (
                    <ExpandableTrigger className="w-full active:scale-[0.98] transition-transform duration-200">
                      <ExpandableCard
                        className="w-full relative bg-surface-dark border-[1.5px] border-neutral-800/80 hover:border-lime/60 transition-colors duration-500 rounded-[2.5rem] group shadow-[0_20px_40px_-15px_rgba(0,0,0,0.3)] hover:shadow-lime/5 overflow-hidden"
                        collapsedSize={{ width: undefined, height: 280 }}
                        expandedSize={{ width: undefined, height: undefined }}
                        hoverToExpand={false}
                        expandDelay={300}
                        collapseDelay={250}
                      >
                        <div className="flex flex-col w-full p-6 md:p-8">
                          <ExpandableCardHeader>
                            <div className="flex justify-between items-start w-full">
                              <div className="flex items-start flex-col gap-2">
                                <h3
                                  className="font-heading font-extrabold text-white transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]"
                                  style={{
                                    fontSize: isExpanded ? '40px' : '32px',
                                    lineHeight: '1',
                                    letterSpacing: '-0.03em',
                                  }}
                                >
                                  {service.shortTitle}
                                </h3>
                              </div>
                              <div className="p-3.5 bg-neutral-900 rounded-2xl text-lime transition-all duration-300 group-hover:bg-lime group-hover:text-ink">
                                <Icon className="w-5 h-5" />
                              </div>
                            </div>
                          </ExpandableCardHeader>

                          <ExpandableCardContent className="flex flex-col mt-4">
                            {!isExpanded && (
                              <div className="pb-16">
                                <p className="font-body text-neutral-400 text-[15px] leading-relaxed line-clamp-2">
                                  {service.tagline}
                                </p>
                              </div>
                            )}

                            <ExpandableContent
                              preset="fade"
                              stagger
                              staggerChildren={0.08}
                              className="flex flex-col justify-between mt-2"
                            >
                              <p className="text-[15px] text-neutral-300 mb-6 leading-relaxed">
                                {service.overview}
                              </p>
                              <div className="mb-8">
                                <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-neutral-400 mb-4">
                                  Core Capabilities
                                </h4>
                                <ul className="space-y-3">
                                  {service.capabilities.slice(0, 3).map((cap, i) => (
                                    <li key={i} className="flex items-start text-[14px] text-neutral-300">
                                      <div className="w-1.5 h-1.5 rounded-full bg-lime/60 mr-3 mt-1.5 flex-shrink-0" />
                                      {cap}
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              <Button
                                onClick={(e) => {
                                  e.stopPropagation()
                                  navigate(`/services/${service.slug}`)
                                }}
                                className="w-full bg-lime text-ink hover:bg-lime/90 font-bold active:scale-[0.97] transition-transform h-12"
                              >
                                Explore Capability <ArrowUpRight className="ml-2 w-4 h-4" />
                              </Button>
                            </ExpandableContent>

                            {!isExpanded && (
                              <div className="absolute bottom-6 md:bottom-8 left-6 md:left-8 right-6 md:right-8 pt-6 border-t border-neutral-800 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                  <div className="h-[2px] w-8 transition-all duration-300 group-hover:w-12 bg-lime" />
                                  <span className="font-mono text-[11px] font-semibold tracking-[0.1em] uppercase text-lime transition-colors duration-300">
                                    Expand Details
                                  </span>
                                </div>
                              </div>
                            )}
                          </ExpandableCardContent>
                        </div>
                      </ExpandableCard>
                    </ExpandableTrigger>
                  )}
                </Expandable>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

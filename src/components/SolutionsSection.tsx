import { useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import { CAPABILITIES, CapabilityItem } from '../data/heartcodeData';

interface SolutionsSectionProps {
  onScopeCapability: (capabilityTitle: string) => void;
}

export function SolutionsSection({ onScopeCapability }: SolutionsSectionProps) {
  const [expandedId, setExpandedId] = useState<string>('software-engineering');

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? '' : id));
  };

  return (
    <section id="solutions" className="py-20 md:py-28 bg-[#070D1F] border-b border-white/10">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12 md:mb-16">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#FF4DA6] mb-3">01. Capabilities & Solutions</p>
            <h2
              className="font-display font-bold text-white tracking-tight leading-[1.12]"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.65rem)', textWrap: 'balance' }}
            >
              Practical engineering, design, and automation for teams ready to scale.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-slate-300 leading-relaxed">
              Every engagement starts with operational clarity: understand the bottleneck, choose
              durable tools, and ship software your team can maintain with confidence.
            </p>
          </div>
        </div>

        {/* Asymmetric Bento Grid with Logo-Aligned Contrast */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {CAPABILITIES.map((cap: CapabilityItem, index: number) => {
            const isHeroGradient = index === 0;
            const isFeatured = index < 2;
            const colSpanClass = isFeatured ? 'lg:col-span-3' : 'lg:col-span-2';
            const isExpanded = expandedId === cap.id;

            const cardClasses = isHeroGradient
              ? 'bg-gradient-to-br from-[#0052FF]/30 via-[#101629] to-[#E6007A]/25 border-[#E6007A]/40 text-white shadow-[0_20px_42px_-18px_rgba(230,0,122,0.3)]'
              : 'hc-brand-card text-slate-100';

            return (
              <article
                key={cap.id}
                className={`${colSpanClass} rounded-2xl border p-7 flex flex-col justify-between transition-all duration-150 ${cardClasses}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <span className="font-mono text-sm font-semibold text-[#FF4DA6] tabular-nums">
                      {cap.number}
                    </span>
                    <span className="text-xs font-medium text-slate-400 tabular-nums">
                      Typical sprint: {cap.timeline}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl text-white mb-3 leading-snug">
                    {cap.title}
                  </h3>

                  <p className="text-sm md:text-base text-slate-300 leading-relaxed mb-5">
                    {cap.summary}
                  </p>

                  <div className="text-xs text-slate-400 font-medium mb-5">
                    {cap.stack.join(' · ')}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 space-y-4">
                  <button
                    type="button"
                    onClick={() => toggleExpand(cap.id)}
                    aria-expanded={isExpanded}
                    className="w-full flex items-center justify-between text-xs font-semibold text-slate-200 hover:text-white transition-colors cursor-pointer py-1"
                  >
                    <span>{isExpanded ? 'Hide deliverables' : 'View deliverables'}</span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="pt-2 space-y-3">
                      <ul className="space-y-2 text-sm text-slate-300">
                        {cap.deliverables.map((d) => (
                          <li key={d} className="flex items-start gap-2">
                            <span className="font-mono text-xs text-[#FF4DA6] mt-1" aria-hidden="true">
                              —
                            </span>
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="text-xs text-slate-400 pt-1">
                        Outcome: <span className="text-slate-200 font-medium">{cap.outcome}</span>
                      </p>
                    </div>
                  )}

                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => onScopeCapability(cap.title)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FF4DA6] hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Scope this service
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

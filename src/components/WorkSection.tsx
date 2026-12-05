import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { CASE_STUDIES, CaseStudy } from '../data/heartcodeData';
import { MediaFrame } from './MediaFrame';

interface WorkSectionProps {
  onRequestSimilar: (projectTitle: string) => void;
}

type CategoryFilter = 'All' | 'Software Engineering' | 'AI & Automation' | 'Academy & EdTech';

const CATEGORIES: CategoryFilter[] = [
  'All',
  'Software Engineering',
  'AI & Automation',
  'Academy & EdTech',
];

export function WorkSection({ onRequestSimilar }: WorkSectionProps) {
  const [filter, setFilter] = useState<CategoryFilter>('All');
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);

  const filteredStudies =
    filter === 'All' ? CASE_STUDIES : CASE_STUDIES.filter((c) => c.category === filter);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedStudy(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <section id="work" className="py-20 md:py-28 bg-[#0B1229] border-b border-white/10">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        {/* Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#FF4DA6] mb-3">02. Selected Work</p>
            <h2
              className="font-display font-bold text-white tracking-tight leading-[1.12]"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.65rem)', textWrap: 'balance' }}
            >
              Systems shipped for operations, automation, and technical learning.
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="group"
            aria-label="Filter case studies by discipline"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#101629] border border-white/10 rounded-lg self-start lg:self-auto shadow-xs"
          >
            {CATEGORIES.map((category) => {
              const active = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setFilter(category)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-[#0052FF] to-[#E6007A] text-white'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Case Study Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredStudies.map((study) => (
            <article
              key={study.id}
              className="group hc-brand-card rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/9] border-b border-white/10 overflow-hidden relative">
                  {study.imageSrc && (
                    <>
                      <MediaFrame
                        src={study.imageSrc}
                        alt={study.imageAlt || study.title}
                        fallbackTitle={study.title}
                        className="w-full h-full"
                        imgClassName="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#070D1F]/80 via-transparent to-transparent pointer-events-none" />
                      <span className="absolute bottom-3 left-5 text-xs font-semibold text-white">
                        {study.client} · {study.location}
                      </span>
                    </>
                  )}
                </div>

                <div className="p-7">
                  {/* Unboxed Metadata Line */}
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400 mb-3">
                    <span className="text-[#FF4DA6] font-semibold">{study.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{study.client}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{study.duration}</span>
                  </div>

                  <h3 className="font-display font-bold text-xl text-white mb-2.5 leading-snug">
                    {study.title}
                  </h3>

                  <p className="text-sm md:text-base text-slate-300 leading-relaxed mb-6">
                    {study.summary}
                  </p>
                </div>
              </div>

              <div className="px-7 pb-7 pt-4 border-t border-white/10 flex items-end justify-between gap-4">
                <div>
                  <div className="font-display font-extrabold text-xl text-white tabular-nums">
                    {study.headlineMetric}
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">{study.metricContext}</div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedStudy(study)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FF4DA6] hover:text-white whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                >
                  Case brief
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Case Study Slide-Over Detail Modal */}
      {selectedStudy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-xs"
          onClick={() => setSelectedStudy(null)}
        >
          <div
            className="w-full max-w-xl bg-[#0D142C] h-full overflow-y-auto border-l border-white/10 p-7 md:p-10 flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-start justify-between gap-4 pb-6 border-b border-white/10">
                <div>
                  <div className="text-xs font-medium text-slate-400 mb-2">
                    {selectedStudy.category} · {selectedStudy.location} · {selectedStudy.duration}
                  </div>
                  <h3
                    id="case-modal-title"
                    className="font-display font-bold text-2xl text-white leading-snug"
                  >
                    {selectedStudy.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedStudy(null)}
                  aria-label="Close case brief"
                  className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-white/10 text-slate-300 hover:text-white hover:bg-white/5 shrink-0 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {selectedStudy.imageSrc && (
                <div className="mt-6 aspect-[16/9] rounded-xl overflow-hidden border border-white/10">
                  <MediaFrame
                    src={selectedStudy.imageSrc}
                    alt={selectedStudy.imageAlt || selectedStudy.title}
                    fallbackTitle={selectedStudy.title}
                    className="w-full h-full"
                  />
                </div>
              )}

              <div className="py-6 border-b border-white/10">
                <div className="font-display font-extrabold text-2xl text-[#FF4DA6] tabular-nums">
                  {selectedStudy.headlineMetric}
                </div>
                <p className="text-sm text-slate-300 mt-1">{selectedStudy.metricContext}</p>
              </div>

              <div className="py-6 space-y-6">
                <div>
                  <h4 className="font-display font-bold text-sm text-white mb-2">
                    Client & Operational Challenge
                  </h4>
                  <p className="text-sm text-slate-300 leading-relaxed">{selectedStudy.challenge}</p>
                </div>

                <div>
                  <h4 className="font-display font-bold text-sm text-white mb-2">
                    Engineering & Architecture
                  </h4>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {selectedStudy.architecture}
                  </p>
                </div>

                <div>
                  <h4 className="font-display font-bold text-sm text-white mb-2.5">
                    Key Deliverables
                  </h4>
                  <ul className="space-y-2 text-sm text-slate-300">
                    {selectedStudy.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="font-mono text-xs text-[#FF4DA6] mt-0.5">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-white/10 flex items-center justify-between gap-4">
              <span className="text-xs text-slate-400">Client: {selectedStudy.client}</span>
              <button
                type="button"
                onClick={() => {
                  const title = selectedStudy.title;
                  setSelectedStudy(null);
                  onRequestSimilar(`Similar build to: ${title}`);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-[#0052FF] to-[#E6007A] hover:opacity-95 rounded-lg transition-opacity whitespace-nowrap cursor-pointer shadow-[0_10px_25px_-5px_rgba(230,0,122,0.4)]"
              >
                Scope a Similar Build
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

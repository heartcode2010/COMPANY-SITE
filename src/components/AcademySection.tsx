import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, BookOpen, CheckCircle2 } from 'lucide-react';
import { ACADEMY_TRACKS } from '../data/heartcodeData';
import { MediaFrame } from './MediaFrame';

interface AcademySectionProps {
  onEnrollTrack: (trackTitle: string) => void;
}

export function AcademySection({ onEnrollTrack }: AcademySectionProps) {
  const [activeTrackId, setActiveTrackId] = useState<string>(ACADEMY_TRACKS[0].id);
  const currentTrack =
    ACADEMY_TRACKS.find((t) => t.id === activeTrackId) || ACADEMY_TRACKS[0];

  return (
    <section
      id="academy"
      className="py-20 md:py-28 bg-[#070D1F] border-b border-white/10"
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12 md:mb-14">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#FF4DA6] mb-3">03. Heartcode Academy</p>
            <h2
              className="font-display font-bold text-white tracking-tight leading-[1.12]"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.65rem)', textWrap: 'balance' }}
            >
              Less passive watching. More building, reviewing, and shipping.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-slate-300 leading-relaxed">
              Structured technical pathways for individual learners and corporate teams. Every track
              combines weekly live engineering labs, mentor code reviews, and a deployed capstone.
            </p>
          </div>
        </div>

        {/* Editorial Visual + Track Selector + Syllabus */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Mentorship Photography + Track Switcher */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-white/10 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.6)]">
              <MediaFrame
                src="/src/assets/images/academy_coding_cohort_1796041076926.jpg"
                alt="Heartcode instructor mentoring software engineering learners over code"
                fallbackTitle="Heartcode Academy Mentorship"
                className="w-full h-full"
                imgClassName="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#070D1F]/90 via-[#070D1F]/50 to-transparent p-5">
                <p className="text-xs font-semibold text-[#FF4DA6]">
                  Live Cohort Labs · Eket, Uyo, Imo State & Remote
                </p>
                <p className="font-display font-bold text-base text-white mt-0.5">
                  Hands-on code review with practising engineers
                </p>
              </div>
            </div>

            <div
              role="tablist"
              aria-label="Academy learning pathways"
              className="flex flex-col gap-2"
            >
              {ACADEMY_TRACKS.map((track) => {
                const isSelected = track.id === activeTrackId;
                return (
                  <button
                    key={track.id}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => setActiveTrackId(track.id)}
                    className={`w-full text-left px-4 py-3.5 rounded-xl border transition-all duration-150 cursor-pointer flex items-center justify-between gap-4 ${
                      isSelected
                        ? 'bg-gradient-to-r from-[#0052FF] to-[#E6007A] border-transparent text-white shadow-[0_10px_25px_-5px_rgba(230,0,122,0.4)]'
                        : 'hc-brand-card text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`font-mono text-xs font-semibold tabular-nums shrink-0 ${
                          isSelected ? 'text-pink-100' : 'text-[#FF4DA6]'
                        }`}
                      >
                        {track.number}
                      </span>
                      <span className="font-display font-bold text-sm md:text-base truncate">
                        {track.title}
                      </span>
                    </div>
                    <span
                      className={`text-xs tabular-nums shrink-0 ${
                        isSelected ? 'text-pink-100' : 'text-slate-400'
                      }`}
                    >
                      {track.duration}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Selected Track Syllabus Detail */}
          <div className="lg:col-span-7 hc-brand-card rounded-2xl overflow-hidden shadow-[0_24px_50px_-20px_rgba(0,0,0,0.6)] flex flex-col justify-between">
            <div className="h-1 w-full bg-gradient-to-r from-[#0052FF] via-[#A855F7] to-[#E6007A]" />

            <motion.div
              key={currentTrack.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="p-7 md:p-9 flex-1 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#FF4DA6] mb-4">
                  <span>{currentTrack.duration}</span>
                  <span aria-hidden="true" className="text-slate-600">·</span>
                  <span className="text-[#0052FF]">{currentTrack.format}</span>
                </div>

                <h3 className="font-display font-bold text-2xl md:text-3xl text-white mb-3">
                  {currentTrack.title}
                </h3>

                <p className="text-sm text-slate-400 mb-5">
                  Designed for:{' '}
                  <span className="text-white font-medium">{currentTrack.audience}</span>
                </p>

                <p className="text-base text-slate-300 leading-relaxed mb-7">
                  {currentTrack.summary}
                </p>

                <div className="mb-7">
                  <h4 className="text-xs font-semibold text-slate-200 mb-3.5">
                    Core Curriculum Modules
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {currentTrack.modules.map((mod) => (
                      <li
                        key={mod}
                        className="flex items-start gap-2.5 p-3.5 rounded-lg bg-[#101629] border border-white/10 text-sm text-slate-200"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#FF4DA6] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{mod}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-[#E6007A]/10 border border-[#E6007A]/30 flex items-start gap-3">
                  <BookOpen
                    className="w-5 h-5 text-[#FF4DA6] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-xs font-semibold text-[#FF4DA6]">Capstone Outcome</div>
                    <p className="text-sm text-white mt-0.5 leading-relaxed">
                      {currentTrack.capstone}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-slate-400">
                  Available for individual cohorts & organizational team upskilling
                </span>
                <button
                  type="button"
                  onClick={() => onEnrollTrack(currentTrack.title)}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-gradient-to-r from-[#0052FF] to-[#E6007A] hover:opacity-95 rounded-lg transition-opacity whitespace-nowrap shrink-0 cursor-pointer shadow-[0_10px_25px_-5px_rgba(230,0,122,0.4)]"
                >
                  Request Enrolment or Team Training
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

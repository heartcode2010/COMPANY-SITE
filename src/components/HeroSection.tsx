import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { HERO_METRICS } from '../data/heartcodeData';
import { MediaFrame } from './MediaFrame';
import { ProjectCalculator } from './ProjectCalculator';

interface HeroSectionProps {
  onScheduleCall: () => void;
  onSelectAcademy: () => void;
  onSelectEstimatedProject: (summary: string) => void;
}

export function HeroSection({
  onScheduleCall,
  onSelectAcademy,
  onSelectEstimatedProject,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative pt-12 pb-20 md:pt-20 md:pb-28 border-b border-white/10 hc-brand-canvas overflow-hidden"
    >
      <div className="absolute inset-0 hc-brand-grid pointer-events-none" aria-hidden="true" />

      <div className="relative max-w-[1280px] mx-auto px-6 lg:px-10">
        {/* Top Clarity Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E6007A]/15 border border-[#E6007A]/35 text-xs font-semibold text-[#FF4DA6] mb-6">
          <span className="w-2 h-2 rounded-full bg-[#E6007A] animate-pulse" />
          Software Engineering Studio & Tech Academy · Eket, Uyo, Imo State & Remote
        </div>

        {/* 2-Column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-14">
          {/* Left Column: Direct Plain-English Value Proposition */}
          <div className="lg:col-span-7 space-y-6">
            <h1
              className="font-display font-extrabold text-white tracking-[-0.03em] leading-[1.07]"
              style={{ fontSize: 'clamp(2.5rem, 4.4vw, 4rem)', textWrap: 'balance' }}
            >
              We build custom software for businesses & train{' '}
              <span className="bg-gradient-to-r from-[#0052FF] via-[#A855F7] to-[#E6007A] bg-clip-text text-transparent">
                world-class developers
              </span>
              .
            </h1>

            <p className="text-base md:text-lg text-slate-300 leading-[1.65] max-w-[58ch]">
              Heartcode Technologies is an elite software engineering studio and technical academy. We
              partner with growing companies to design secure web/mobile apps and automate workflows,
              while running rigorous, project-led training cohorts for aspiring engineers.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onScheduleCall}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-[#0052FF] to-[#E6007A] hover:opacity-95 rounded-lg transition-opacity whitespace-nowrap cursor-pointer shadow-[0_10px_25px_-5px_rgba(230,0,122,0.4)]"
              >
                Book a Free Discovery Call
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onSelectAcademy}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-slate-200 bg-[#101629] hover:bg-[#161E38] border border-white/10 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                Explore Training Academy
                <ArrowRight className="w-4 h-4 text-[#E6007A]" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/10 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0052FF] shrink-0" />
                <span>Custom Web & Mobile Apps</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#E6007A] shrink-0" />
                <span>AI & Workflow Automation</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0052FF] shrink-0" />
                <span>Project-Led Tech Bootcamps</span>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Studio Photo */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] lg:aspect-[1/1] rounded-2xl overflow-hidden border border-white/10 shadow-[0_24px_50px_-20px_rgba(0,0,0,0.6)]">
              <MediaFrame
                src="/src/assets/images/hero_heartcode_studio_1796041076808.jpg"
                alt="Heartcode software engineers collaborating in studio workspace"
                fallbackTitle="Heartcode Studio Team"
                className="w-full h-full"
                imgClassName="w-full h-full object-cover object-center"
              />
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#0052FF] via-[#A855F7] to-[#E6007A]" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#070D1F]/90 via-[#070D1F]/50 to-transparent p-6">
                <p className="text-xs font-semibold text-[#FF4DA6]">Engineering Studio & Academy</p>
                <p className="font-display font-bold text-lg text-white mt-0.5">
                  Building software that scales. Training talent that leads.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Scope Estimator Component Embedded directly in Hero */}
        <div className="mt-8">
          <ProjectCalculator onSelectEstimatedProject={onSelectEstimatedProject} />
        </div>

        {/* Full-Width 4-Column Quantitative Proof Strip */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {HERO_METRICS.map((metric, idx) => (
            <div
              key={metric.label}
              className="hc-brand-card rounded-xl p-5 space-y-1"
            >
              <div
                className={`font-display font-extrabold text-2xl md:text-3xl tracking-tight tabular-nums ${
                  idx % 2 === 0 ? 'text-white' : 'text-[#FF4DA6]'
                }`}
              >
                {metric.value}
              </div>
              <div className="text-sm font-semibold text-slate-200">{metric.label}</div>
              <div className="text-xs text-slate-400 leading-relaxed">{metric.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

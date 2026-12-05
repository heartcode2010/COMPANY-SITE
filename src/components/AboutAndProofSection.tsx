import { TESTIMONIALS } from '../data/heartcodeData';
import { OfficialHeartcodeLogo } from './HeartcodeMark';
import { MediaFrame } from './MediaFrame';

const ECOSYSTEM_PILLARS = [
  {
    number: '01.',
    title: 'Product Engineering Studio',
    description:
      'We partner directly with founders, operations leaders, and institutions to design and ship durable software systems—not disposable prototypes.',
  },
  {
    number: '02.',
    title: 'Practical Technology Academy',
    description:
      'Our academy bridges the gap between classroom syntax and production engineering through guided builds, code reviews, and real deployment standards.',
  },
  {
    number: '03.',
    title: 'Connected Builder Community',
    description:
      'Rooted in Nigeria and collaborating globally, Heartcode brings engineers, designers, mentors, and hiring partners into one active network.',
  },
];

export function AboutAndProofSection() {
  return (
    <section id="about" className="py-20 md:py-28 bg-[#0B1229] border-b border-white/10">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        {/* Top Row: Studio Portrait + Official Brand Lockup + Ecosystem Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pb-16 md:pb-20 border-b border-white/10">
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-12 gap-5 items-end">
            {/* Editorial Studio Culture Portrait */}
            <div className="sm:col-span-7 relative aspect-[3/4] rounded-2xl overflow-hidden border border-white/10 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.6)]">
              <MediaFrame
                src="/src/assets/images/about_studio_culture_1796041077650.jpg"
                alt="Heartcode Technologies engineering lead standing in sunlit workspace"
                fallbackTitle="Heartcode Studio Leadership"
                className="w-full h-full"
                imgClassName="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#070D1F]/90 via-[#070D1F]/40 to-transparent p-4">
                <p className="text-xs font-semibold text-white">Engineering Culture</p>
                <p className="text-[11px] text-[#FF4DA6] mt-0.5">Eket · Uyo · Imo State · Remote</p>
              </div>
            </div>

            {/* Official Heartcode Brand Mark Card */}
            <div className="sm:col-span-5 p-1.5 rounded-2xl bg-[#101629] border border-white/10 shadow-[0_14px_30px_-18px_rgba(0,0,0,0.5)]">
              <OfficialHeartcodeLogo className="p-4 border-0" />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-sm font-semibold text-[#FF4DA6] mb-3">04. About Heartcode</p>
              <h2
                className="font-display font-bold text-white tracking-tight leading-[1.12]"
                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.65rem)', textWrap: 'balance' }}
              >
                One ecosystem connecting real engineering with human capability.
              </h2>
            </div>

            <p className="text-base text-slate-300 leading-relaxed">
              Heartcode Technologies was founded on a straightforward observation: organizations
              struggle to find dependable engineering partners, while promising talent lacks
              practical production mentorship. By running an active software studio alongside a
              rigorous academy, our instructors stay grounded in live engineering standards and our
              clients benefit from a disciplined engineering culture.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
              {ECOSYSTEM_PILLARS.map((pillar, idx) => (
                <div key={pillar.number} className="space-y-2">
                  <span
                    className={`font-mono text-xs font-semibold ${
                      idx === 2 ? 'text-[#0052FF]' : 'text-[#FF4DA6]'
                    }`}
                  >
                    {pillar.number}
                  </span>
                  <h3 className="font-display font-bold text-base text-white">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{pillar.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Row: Attributable Partner Testimonials */}
        <div className="pt-16 md:pt-20">
          <div className="mb-10">
            <h3 className="font-display font-bold text-xl md:text-2xl text-white">
              Partner Perspectives
            </h3>
            <p className="text-sm text-slate-400 mt-1">
              Measured outcomes from engineering and operations teams we have built and trained with.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TESTIMONIALS.map((item, idx) => (
              <blockquote
                key={item.name}
                className="hc-brand-card rounded-2xl p-7 md:p-8 flex flex-col justify-between"
              >
                <p className="text-base text-slate-200 leading-relaxed mb-6">
                  “{item.quote}”
                </p>
                <footer className="pt-5 border-t border-white/10 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <div className="font-display font-bold text-sm text-white">
                      {item.name}
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5">
                      {item.role} · {item.organization}
                    </div>
                  </div>
                  <div
                    className={`text-xs font-semibold tabular-nums ${
                      idx === 0 ? 'text-[#FF4DA6]' : 'text-[#0052FF]'
                    }`}
                  >
                    {item.outcome}
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

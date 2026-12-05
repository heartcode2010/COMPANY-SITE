import { HeartcodeIcon } from './HeartcodeMark';

export function Footer() {
  return (
    <footer className="bg-[#070D1F] border-t border-white/10 py-14 md:py-16">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <a href="#top" className="inline-flex items-center gap-2.5">
              <HeartcodeIcon className="w-7 h-7" />
              <span className="font-display font-bold text-lg tracking-tight text-white">
                Heartcode Technologies
              </span>
            </a>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Elite software engineering studio, applied AI consultancy, and practical technology academy
              helping organizations ship durable products and grow technical talent.
            </p>
            <div className="text-xs text-slate-500">
              Eket, Uyo, Imo State & Remote
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
            <div className="space-y-3">
              <div className="font-display font-bold text-xs text-slate-200 uppercase tracking-wider">Solutions</div>
              <ul className="space-y-2.5 text-slate-400">
                <li>
                  <a href="#solutions" className="hover:text-white transition-colors">
                    Software Platforms
                  </a>
                </li>
                <li>
                  <a href="#solutions" className="hover:text-white transition-colors">
                    AI & Automation
                  </a>
                </li>
                <li>
                  <a href="#solutions" className="hover:text-white transition-colors">
                    UI/UX Design Systems
                  </a>
                </li>
                <li>
                  <a href="#work" className="hover:text-white transition-colors">
                    Selected Work
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <div className="font-display font-bold text-xs text-slate-200 uppercase tracking-wider">Academy</div>
              <ul className="space-y-2.5 text-slate-400">
                <li>
                  <a href="#academy" className="hover:text-white transition-colors">
                    Web Engineering
                  </a>
                </li>
                <li>
                  <a href="#academy" className="hover:text-white transition-colors">
                    Python & Applied AI
                  </a>
                </li>
                <li>
                  <a href="#academy" className="hover:text-white transition-colors">
                    UI/UX Design Track
                  </a>
                </li>
                <li>
                  <a href="#academy" className="hover:text-white transition-colors">
                    Corporate Upskilling
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <div className="font-display font-bold text-xs text-slate-200 uppercase tracking-wider">Company</div>
              <ul className="space-y-2.5 text-slate-400">
                <li>
                  <a href="#about" className="hover:text-white transition-colors">
                    About Heartcode
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white transition-colors">
                    Start a Project
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+2348140473040"
                    className="hover:text-white transition-colors tabular-nums"
                  >
                    +234 814 047 3040
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:heartcodetechnologies@gmail.com"
                    className="hover:text-white transition-colors break-all"
                  >
                    heartcodetechnologies@gmail.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <span>© 2026 Heartcode Technologies. All rights reserved.</span>
          <span>Engineering digital products & technical capability.</span>
        </div>
      </div>
    </footer>
  );
}

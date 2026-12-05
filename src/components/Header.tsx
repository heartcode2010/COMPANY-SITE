import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { HeartcodeIcon } from './HeartcodeMark';

interface HeaderProps {
  onStartProject: () => void;
}

const NAV_LINKS = [
  { label: 'Solutions', href: '#solutions' },
  { label: 'Work', href: '#work' },
  { label: 'Academy', href: '#academy' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Header({ onStartProject }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const handleCtaClick = () => {
    setMobileOpen(false);
    onStartProject();
  };

  return (
    <header className="sticky top-0 z-40 bg-[#070D1F]/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 group focus-visible:rounded-md"
        >
          <HeartcodeIcon className="w-7 h-7 transition-transform duration-150 group-hover:scale-105" />
          <span className="font-display font-bold text-lg tracking-tight text-white">
            Heartcode Technologies
          </span>
        </a>

        {/* Zone 2: 5 Concise Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 text-slate-300 hover:text-white border-b-2 border-transparent hover:border-[#E6007A] transition-colors duration-150"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleCtaClick}
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-[#0052FF] to-[#E6007A] hover:opacity-95 rounded-lg transition-opacity duration-150 whitespace-nowrap shrink-0 cursor-pointer shadow-[0_10px_25px_-5px_rgba(230,0,122,0.35)]"
          >
            Start a Project
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/10 text-slate-200 hover:bg-white/5 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#0B1229] px-6 py-5 space-y-3">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="py-3 px-2 text-base font-medium text-slate-300 hover:text-white border-b border-white/5 last:border-b-0"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="pt-2">
            <button
              type="button"
              onClick={handleCtaClick}
              className="w-full py-3 px-5 text-sm font-semibold text-white bg-gradient-to-r from-[#0052FF] to-[#E6007A] rounded-lg transition-opacity cursor-pointer"
            >
              Start a Project
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

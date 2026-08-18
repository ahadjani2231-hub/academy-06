import { useEffect, useState } from 'react';
import { GraduationCap, Menu, X } from 'lucide-react';
import { navLinks } from '@/data/content';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-lg border-b border-charcoal-100 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between h-18 py-4">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            <span
              className={`flex items-center justify-center w-10 h-10 rounded-xl transition-colors duration-500 ${
                scrolled ? 'bg-navy-900' : 'bg-white/10 backdrop-blur-md ring-1 ring-white/20'
              }`}
            >
              <GraduationCap
                className={`w-5 h-5 transition-colors duration-500 ${
                  scrolled ? 'text-white' : 'text-white'
                }`}
              />
            </span>
            <span className="flex flex-col leading-none">
              <span
                className={`font-display font-700 text-lg tracking-tight transition-colors duration-500 ${
                  scrolled ? 'text-navy-900' : 'text-white'
                }`}
              >
                Nexus
              </span>
              <span
                className={`text-[10px] uppercase tracking-[0.2em] font-500 transition-colors duration-500 ${
                  scrolled ? 'text-charcoal-400' : 'text-white/70'
                }`}
              >
                Learning Academy
              </span>
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`px-4 py-2 text-sm font-500 rounded-full transition-colors duration-300 ${
                  scrolled
                    ? 'text-charcoal-600 hover:text-navy-900 hover:bg-navy-50'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="#admissions"
              className={`px-5 py-2.5 text-sm font-600 rounded-full transition-all duration-300 ${
                scrolled
                  ? 'bg-accent-400 text-charcoal-950 hover:bg-accent-300 shadow-sm'
                  : 'bg-white text-navy-900 hover:bg-accent-400 hover:text-charcoal-950'
              }`}
            >
              Apply Now
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen(!open)}
            className={`lg:hidden flex items-center justify-center w-10 h-10 rounded-lg transition-colors ${
              scrolled ? 'text-navy-900 hover:bg-navy-50' : 'text-white hover:bg-white/10'
            }`}
            aria-label="Toggle menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="lg:hidden pb-6 animate-fade-in">
            <div className="flex flex-col gap-1 bg-white rounded-2xl p-4 shadow-lg border border-charcoal-100">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="px-4 py-3 text-sm font-500 text-charcoal-700 hover:text-navy-900 hover:bg-navy-50 rounded-xl transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#admissions"
                onClick={() => setOpen(false)}
                className="mt-2 px-4 py-3 text-sm font-600 text-center bg-accent-400 text-charcoal-950 rounded-xl hover:bg-accent-300 transition-colors"
              >
                Apply Now
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

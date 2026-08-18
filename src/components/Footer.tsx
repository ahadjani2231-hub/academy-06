import { GraduationCap, Phone, Mail, MapPin } from 'lucide-react';
import { navLinks } from '@/data/content';

const resources = [
  { label: 'Student Portal', href: '#' },
  { label: 'Library', href: '#' },
  { label: 'Research Labs', href: '#' },
  { label: 'Career Services', href: '#' },
];

const about = [
  { label: 'Our Story', href: '#' },
  { label: 'Campus Life', href: '#' },
  { label: 'News & Events', href: '#' },
  { label: 'Contact', href: '#' },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal-950 text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-5">
              <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-navy-900">
                <GraduationCap className="w-5 h-5 text-white" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display font-700 text-lg">Nexus</span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-white/50">
                  Learning Academy
                </span>
              </span>
            </div>
            <p className="text-sm text-white/50 leading-relaxed max-w-xs">
              An academy built for the curious. Established 1998, educating the next generation
              of leaders, researchers and innovators.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-xs font-700 uppercase tracking-[0.2em] text-white/40 mb-5">
              Explore
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/70 hover:text-accent-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-xs font-700 uppercase tracking-[0.2em] text-white/40 mb-5">
              Resources
            </h4>
            <ul className="space-y-3">
              {resources.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-sm text-white/70 hover:text-accent-400 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <h4 className="text-xs font-700 uppercase tracking-[0.2em] text-white/40 mb-5 mt-8">
              About
            </h4>
            <ul className="space-y-3">
              {about.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-sm text-white/70 hover:text-accent-400 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-700 uppercase tracking-[0.2em] text-white/40 mb-5">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-accent-400 shrink-0 mt-0.5" />
                <span className="text-sm text-white/70 leading-relaxed">
                  1200 Academy Lane
                  <br />
                  Cambridge, MA 02139
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-accent-400 shrink-0" />
                <a href="tel:+16175550100" className="text-sm text-white/70 hover:text-accent-400 transition-colors">
                  +1 (617) 555-0100
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-accent-400 shrink-0" />
                <a href="mailto:admissions@nexus.edu" className="text-sm text-white/70 hover:text-accent-400 transition-colors">
                  admissions@nexus.edu
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            © 2026 Nexus Learning Academy. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-white/40 hover:text-white/70 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-xs text-white/40 hover:text-white/70 transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-xs text-white/40 hover:text-white/70 transition-colors">
              Accessibility
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

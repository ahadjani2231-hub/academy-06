import { ArrowRight, CalendarDays, CheckCircle2 } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

const deadlines = [
  { label: 'Early Decision', date: 'Nov 15, 2025' },
  { label: 'Regular Decision', date: 'Jan 30, 2026' },
  { label: 'Late Admission', date: 'Mar 20, 2026' },
];

const benefits = [
  'No application fee for early decision',
  'Merit scholarships up to full tuition',
  'Personal admissions advisor',
  'Rolling notifications',
];

export default function AdmissionBanner() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="admissions" className="relative py-24 lg:py-32 bg-white overflow-hidden">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div
          ref={ref}
          className={`reveal ${visible ? 'is-visible' : ''} relative overflow-hidden rounded-3xl bg-navy-900 text-white`}
        >
          {/* Decorative */}
          <div className="absolute -top-24 -right-24 w-80 h-80 bg-accent-500/15 rounded-full blur-3xl" />
          <div className="absolute -bottom-32 -left-24 w-96 h-96 bg-navy-500/20 rounded-full blur-3xl" />
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 p-8 sm:p-12 lg:p-16 xl:p-20">
            {/* Left: content */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <span className="w-10 h-px bg-accent-400" />
                <span className="text-xs font-700 uppercase tracking-[0.2em] text-accent-400">
                  Admissions 2026
                </span>
              </div>
              <h2 className="font-display font-700 text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-balance">
                Your future starts{' '}
                <span className="italic font-500 text-accent-400">here</span>.
              </h2>
              <p className="mt-6 text-lg text-white/70 leading-relaxed max-w-md">
                Take the first step toward a education that transforms how you think, work,
                and lead. Applications are open now.
              </p>

              {/* CTAs */}
              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <a
                  href="#"
                  className="group inline-flex items-center justify-center gap-2 px-7 py-4 bg-accent-400 text-charcoal-950 font-600 rounded-full hover:bg-accent-300 transition-all duration-300 hover:gap-3"
                >
                  Apply now
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </a>
                <a
                  href="#"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-white/10 backdrop-blur-sm text-white font-500 rounded-full ring-1 ring-white/20 hover:bg-white/15 transition-all duration-300"
                >
                  Book a campus tour
                </a>
              </div>

              {/* Benefits */}
              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {benefits.map((b) => (
                  <div key={b} className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-accent-400 shrink-0" />
                    <span className="text-sm text-white/70">{b}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: deadlines */}
            <div className="lg:flex lg:justify-end">
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 sm:p-8 ring-1 ring-white/10 w-full max-w-md">
                <div className="flex items-center gap-2 mb-6">
                  <CalendarDays className="w-5 h-5 text-accent-400" />
                  <h3 className="font-600 text-lg text-white">Key Deadlines</h3>
                </div>
                <div className="space-y-4">
                  {deadlines.map((d, i) => (
                    <div
                      key={d.label}
                      className="flex items-center justify-between pb-4 border-b border-white/10 last:border-0 last:pb-0"
                    >
                      <div>
                        <p className="font-500 text-white">{d.label}</p>
                        <p className="text-xs text-white/50 mt-0.5">Submit by this date</p>
                      </div>
                      <span className="text-sm font-600 text-accent-400 tabular-nums">{d.date}</span>
                    </div>
                  ))}
                </div>

                {/* Mini stats */}
                <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-2 gap-4">
                  <div>
                    <p className="font-display font-700 text-3xl text-white">12%</p>
                    <p className="text-xs text-white/50 mt-1">Acceptance rate</p>
                  </div>
                  <div>
                    <p className="font-display font-700 text-3xl text-white">$4M</p>
                    <p className="text-xs text-white/50 mt-1">Scholarship fund</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

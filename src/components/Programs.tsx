import { ArrowUpRight } from 'lucide-react';
import { programs } from '@/data/content';
import { useReveal } from '@/hooks/useReveal';

function ProgramCard({ program, index }: { program: (typeof programs)[number]; index: number }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const Icon = program.icon;
  const offset = index % 2 === 0 ? 'lg:mt-0' : 'lg:mt-16';

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${offset}`}
      style={{ animationDelay: `${index * 0.08}s` }}
    >
      <div className="group relative bg-white rounded-2xl border border-charcoal-100 p-7 h-full transition-all duration-500 hover:border-navy-200 hover:shadow-xl hover:-translate-y-1.5 overflow-hidden">
        {/* Accent corner */}
        <div
          className={`absolute top-0 right-0 w-24 h-24 rounded-bl-full transition-opacity duration-500 ${
            program.accent === 'accent'
              ? 'bg-accent-400/15 group-hover:bg-accent-400/25'
              : 'bg-navy-50 group-hover:bg-navy-100'
          }`}
        />

        {/* Icon */}
        <div
          className={`relative inline-flex items-center justify-center w-14 h-14 rounded-xl mb-6 transition-colors duration-500 ${
            program.accent === 'accent'
              ? 'bg-accent-400 text-charcoal-950 group-hover:bg-accent-500'
              : 'bg-navy-900 text-white'
          }`}
        >
          <Icon className="w-6 h-6" />
        </div>

        {/* Level badge */}
        <div className="flex items-center gap-2 mb-3">
          <span className="text-[10px] font-700 uppercase tracking-[0.15em] text-charcoal-400">
            {program.level}
          </span>
          <span className="w-1 h-1 rounded-full bg-charcoal-300" />
          <span className="text-[10px] font-700 uppercase tracking-[0.15em] text-charcoal-400">
            {program.duration}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-display font-600 text-xl text-navy-900 mb-3 leading-snug">
          {program.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-charcoal-500 leading-relaxed mb-6">{program.description}</p>

        {/* Link */}
        <div className="flex items-center gap-1.5 text-sm font-600 text-navy-700 group-hover:text-accent-600 transition-colors">
          <span>Learn more</span>
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </div>
  );
}

export default function Programs() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="programs" className="relative py-24 lg:py-32 bg-white overflow-hidden">
      {/* Background diagonal stripe */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-navy-50/50 -skew-x-6 origin-top-right -z-0" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section header */}
        <div
          ref={ref}
          className={`reveal ${visible ? 'is-visible' : ''} max-w-3xl mb-16 lg:mb-20`}
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="w-10 h-px bg-accent-400" />
            <span className="text-xs font-700 uppercase tracking-[0.2em] text-accent-600">
              Our Programs
            </span>
          </div>
          <h2 className="font-display font-700 text-4xl sm:text-5xl lg:text-6xl text-navy-900 leading-[1.05] tracking-tight text-balance">
            Six disciplines.{' '}
            <span className="italic font-500 text-charcoal-400">One standard.</span>
          </h2>
          <p className="mt-6 text-lg text-charcoal-500 leading-relaxed max-w-xl">
            Every program is built around the same promise: rigorous fundamentals, real research,
            and mentorship from people at the top of their field.
          </p>
        </div>

        {/* Offset grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {programs.map((program, i) => (
            <ProgramCard key={program.title} program={program} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

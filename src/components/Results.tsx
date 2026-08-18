import { Quote, ArrowUpRight } from 'lucide-react';
import { results, graduationImage } from '@/data/content';
import { useReveal } from '@/hooks/useReveal';

function ResultCard({ result, index }: { result: (typeof results)[number]; index: number }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  // Alternate offset for editorial feel
  const offsetClass = index === 0 ? 'lg:mt-0' : index === 1 ? 'lg:mt-20' : 'lg:mt-8';

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${offsetClass}`}
      style={{ animationDelay: `${index * 0.12}s` }}
    >
      <div className="group relative overflow-hidden rounded-2xl bg-white border border-charcoal-100 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
        {/* Image */}
        <div className="relative h-56 overflow-hidden">
          <img
            src={result.image}
            alt={result.name}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/20 to-transparent" />
          {/* Year tag */}
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-navy-900 text-xs font-700 px-3 py-1.5 rounded-full">
            Class of {result.year}
          </div>
          {/* Achievement overlay */}
          <div className="absolute bottom-4 left-4 right-4">
            <p className="text-white font-display font-600 text-lg leading-tight">
              {result.achievement}
            </p>
          </div>
        </div>

        {/* Body */}
        <div className="p-6">
          <div className="flex items-start gap-3 mb-4">
            <Quote className="w-6 h-6 text-accent-400 shrink-0 mt-0.5" />
            <p className="text-sm text-charcoal-600 leading-relaxed">{result.detail}</p>
          </div>
          <div className="flex items-center justify-between pt-4 border-t border-charcoal-100">
            <div>
              <p className="font-600 text-navy-900">{result.name}</p>
              <p className="text-xs text-charcoal-400">Alumni</p>
            </div>
            <div className="flex items-center justify-center w-9 h-9 rounded-full bg-navy-50 text-navy-700 group-hover:bg-accent-400 group-hover:text-charcoal-950 transition-colors">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Results() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="results" className="relative py-24 lg:py-32 bg-charcoal-50 overflow-hidden">
      {/* Large background image strip */}
      <div className="absolute top-0 right-0 w-full lg:w-2/5 h-64 lg:h-full overflow-hidden -z-0">
        <img
          src={graduationImage}
          alt="Graduates celebrating"
          className="w-full h-full object-cover opacity-20 lg:opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-transparent to-charcoal-50" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div
          ref={ref}
          className={`reveal ${visible ? 'is-visible' : ''} max-w-3xl mb-16 lg:mb-20`}
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="w-10 h-px bg-accent-400" />
            <span className="text-xs font-700 uppercase tracking-[0.2em] text-accent-600">
              Student Results
            </span>
          </div>
          <h2 className="font-display font-700 text-4xl sm:text-5xl lg:text-6xl text-navy-900 leading-[1.05] tracking-tight text-balance">
            Where our graduates{' '}
            <span className="italic font-500 text-charcoal-400">land</span>
          </h2>
          <p className="mt-6 text-lg text-charcoal-500 leading-relaxed max-w-xl">
            From Rhodes scholarships to venture-backed startups — our students don&apos;t just
            earn degrees. They build careers that matter.
          </p>
        </div>

        {/* Offset cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {results.map((result, i) => (
            <ResultCard key={result.name} result={result} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

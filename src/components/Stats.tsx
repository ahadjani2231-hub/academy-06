import { useEffect, useRef, useState } from 'react';
import { stats } from '@/data/content';
import { useReveal } from '@/hooks/useReveal';

function useCountUp(target: number, active: boolean, duration = 2000) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    let start: number | null = null;
    let frame: number;

    const step = (ts: number) => {
      if (start === null) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(eased * target));
      if (progress < 1) frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, active, duration]);

  return value;
}

function StatItem({ stat, index }: { stat: (typeof stats)[number]; index: number }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const Icon = stat.icon;
  const count = useCountUp(stat.value, visible);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} relative`}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
        <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-navy-50 text-navy-900 mb-5">
          <Icon className="w-5 h-5" />
        </div>
        <div className="flex items-baseline gap-0.5">
          <span className="font-display font-700 text-5xl lg:text-6xl text-navy-900 tracking-tight tabular-nums">
            {count.toLocaleString()}
          </span>
          <span className="font-display font-700 text-3xl lg:text-4xl text-accent-500">
            {stat.suffix}
          </span>
        </div>
        <p className="mt-2 text-sm font-500 text-charcoal-500 uppercase tracking-wide">
          {stat.label}
        </p>
      </div>
    </div>
  );
}

export default function Stats() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="achievements" className="relative py-24 lg:py-28 bg-white overflow-hidden">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div
          ref={ref}
          className={`reveal ${visible ? 'is-visible' : ''} text-center max-w-2xl mx-auto mb-16`}
        >
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="w-10 h-px bg-accent-400" />
            <span className="text-xs font-700 uppercase tracking-[0.2em] text-accent-600">
              By the Numbers
            </span>
            <span className="w-10 h-px bg-accent-400" />
          </div>
          <h2 className="font-display font-700 text-4xl sm:text-5xl text-navy-900 leading-tight tracking-tight text-balance">
            Results that speak{' '}
            <span className="italic font-500 text-charcoal-400">louder than promises</span>
          </h2>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {stats.map((stat, i) => (
            <StatItem key={stat.label} stat={stat} index={i} />
          ))}
        </div>

        {/* Divider line with accent */}
        <div className="mt-20 flex items-center gap-4">
          <div className="flex-1 h-px bg-charcoal-100" />
          <span className="text-xs font-600 uppercase tracking-[0.2em] text-charcoal-300">
            Established 1998
          </span>
          <div className="flex-1 h-px bg-charcoal-100" />
        </div>
      </div>
    </section>
  );
}

import { ArrowRight, Star, Sparkles } from 'lucide-react';
import { heroImage } from '@/data/content';

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-white">
      {/* Split layout */}
      <div className="flex flex-col lg:flex-row min-h-screen">
        {/* Left: dark navy panel */}
        <div className="relative lg:w-[55%] bg-navy-900 text-white flex flex-col justify-center px-6 sm:px-10 lg:px-16 xl:px-24 py-28 lg:py-0">
          {/* Decorative grid */}
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />
          {/* Glow */}
          <div className="absolute -top-32 -left-32 w-96 h-96 bg-navy-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent-500/10 rounded-full blur-3xl" />

          <div className="relative z-10 max-w-xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm ring-1 ring-white/15 mb-8 animate-fade-in">
              <Sparkles className="w-3.5 h-3.5 text-accent-400" />
              <span className="text-xs font-500 tracking-wide text-white/90">
                Admissions Open · Fall 2026
              </span>
            </div>

            {/* Heading */}
            <h1 className="font-display font-700 text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.05] tracking-tight text-balance animate-fade-up">
              Where ambition meets{' '}
              <span className="relative inline-block">
                <span className="relative z-10 text-accent-400 italic font-500">mastery</span>
                <svg
                  className="absolute -bottom-1 left-0 w-full h-3 text-accent-400/50"
                  viewBox="0 0 200 12"
                  preserveAspectRatio="none"
                  fill="none"
                >
                  <path
                    d="M2 9C50 3 150 3 198 7"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              .
            </h1>

            {/* Subtext */}
            <p className="mt-7 text-lg text-white/70 leading-relaxed max-w-md animate-fade-up [animation-delay:0.15s] opacity-0">
              An academy built for the curious. World-class faculty, hands-on research,
              and a community that pushes you further than you thought possible.
            </p>

            {/* CTAs */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4 animate-fade-up [animation-delay:0.3s] opacity-0">
              <a
                href="#admissions"
                className="group inline-flex items-center justify-center gap-2 px-7 py-4 bg-accent-400 text-charcoal-950 font-600 rounded-full hover:bg-accent-300 transition-all duration-300 hover:gap-3"
              >
                Start your application
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="#programs"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-white/10 backdrop-blur-sm text-white font-500 rounded-full ring-1 ring-white/20 hover:bg-white/15 transition-all duration-300"
              >
                Explore programs
              </a>
            </div>

            {/* Rating row */}
            <div className="mt-12 flex items-center gap-6 animate-fade-up [animation-delay:0.45s] opacity-0">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent-400 text-accent-400" />
                ))}
              </div>
              <div className="h-8 w-px bg-white/15" />
              <div>
                <p className="text-sm font-600 text-white">4.9 / 5</p>
                <p className="text-xs text-white/50">from 2,400+ reviews</p>
              </div>
            </div>
          </div>

          {/* Bottom indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 lg:left-16 lg:translate-x-0 hidden sm:flex items-center gap-2 text-white/40">
            <div className="w-12 h-px bg-white/30" />
            <span className="text-[10px] uppercase tracking-[0.25em]">Scroll</span>
          </div>
        </div>

        {/* Right: image panel */}
        <div className="relative lg:w-[45%] min-h-[50vh] lg:min-h-screen overflow-hidden bg-charcoal-100">
          <img
            src={heroImage}
            alt="Students studying together in a library"
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-navy-900/40 via-transparent to-transparent lg:from-navy-900/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/30 via-transparent to-transparent" />

          {/* Floating stat card */}
          <div className="absolute bottom-8 right-8 sm:bottom-12 sm:right-12 animate-scale-in [animation-delay:0.6s] opacity-0">
            <div className="bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-2xl ring-1 ring-charcoal-100 max-w-[220px]">
              <div className="flex items-baseline gap-1">
                <span className="font-display font-700 text-4xl text-navy-900">98</span>
                <span className="font-display font-700 text-2xl text-navy-900">%</span>
              </div>
              <p className="mt-1 text-xs font-500 text-charcoal-500 leading-snug">
                of graduates placed within 6 months
              </p>
              <div className="mt-3 flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[
                    'https://images.pexels.com/photos/8199620/pexels-photo-8199620.jpeg?auto=compress&cs=tinysrgb&h=80&w=80',
                    'https://images.pexels.com/photos/9572636/pexels-photo-9572636.jpeg?auto=compress&cs=tinysrgb&h=80&w=80',
                    'https://images.pexels.com/photos/8197553/pexels-photo-8197553.jpeg?auto=compress&cs=tinysrgb&h=80&w=80',
                  ].map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt=""
                      className="w-7 h-7 rounded-full object-cover ring-2 ring-white"
                    />
                  ))}
                </div>
                <span className="text-[10px] text-charcoal-400 font-500">+12k alumni</span>
              </div>
            </div>
          </div>

          {/* Floating accent badge top */}
          <div className="absolute top-28 right-8 sm:top-32 sm:right-12 animate-scale-in [animation-delay:0.4s] opacity-0">
            <div className="bg-accent-400 text-charcoal-950 rounded-full px-4 py-2 text-xs font-700 uppercase tracking-wider shadow-lg rotate-3">
              Top 1% Academy
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

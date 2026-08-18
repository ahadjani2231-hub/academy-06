import { ArrowRight } from 'lucide-react';
import { teachers } from '@/data/content';
import { useReveal } from '@/hooks/useReveal';

function TeacherCard({ teacher, index }: { teacher: (typeof teachers)[number]; index: number }) {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} group`}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="relative overflow-hidden rounded-2xl bg-charcoal-900 aspect-[3/4]">
        {/* Image */}
        <img
          src={teacher.image}
          alt={teacher.name}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/20 to-transparent" />

        {/* Experience tag */}
        <div className="absolute top-5 right-5 bg-white/15 backdrop-blur-md text-white text-xs font-600 px-3 py-1.5 rounded-full ring-1 ring-white/20">
          {teacher.experience}
        </div>

        {/* Info */}
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <p className="text-xs font-600 uppercase tracking-[0.15em] text-accent-400 mb-2">
            {teacher.specialty}
          </p>
          <h3 className="font-display font-600 text-2xl leading-tight mb-1">{teacher.name}</h3>
          <p className="text-sm text-white/70">{teacher.title}</p>
        </div>

        {/* Hover detail bar */}
        <div className="absolute bottom-0 left-0 right-0 bg-navy-900 px-6 py-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
          <div className="flex items-center justify-between">
            <p className="text-sm text-white/80">View full profile</p>
            <div className="flex items-center justify-center w-9 h-9 rounded-full bg-accent-400 text-charcoal-950">
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Teachers() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="faculty" className="relative py-24 lg:py-32 bg-navy-950 text-white overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-navy-500/15 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent-500/8 rounded-full blur-3xl" />
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div
          ref={ref}
          className={`reveal ${visible ? 'is-visible' : ''} flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16 lg:mb-20`}
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="w-10 h-px bg-accent-400" />
              <span className="text-xs font-700 uppercase tracking-[0.2em] text-accent-400">
                Our Faculty
              </span>
            </div>
            <h2 className="font-display font-700 text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-balance">
              Mentors who&apos;ve{' '}
              <span className="italic font-500 text-white/50">done it</span> — not just studied it.
            </h2>
          </div>
          <p className="text-white/60 leading-relaxed max-w-sm">
            Our professors come from leading research labs and industry. They teach from experience,
            not just from textbooks.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {teachers.map((teacher, i) => (
            <TeacherCard key={teacher.name} teacher={teacher} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

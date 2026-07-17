import { ScrollReveal } from '../ui/ScrollReveal';
import { GlowCard } from '../ui/GlowCard';
import { internshipsData } from '../../data/internships';
import { FiBriefcase, FiCalendar, FiMapPin } from 'react-icons/fi';

export function Internships() {
  return (
    <section id="experience" className="py-24 bg-white dark:bg-[#050508] relative overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section header */}
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-sm font-semibold tracking-[0.25em] text-indigo-600 dark:text-indigo-400 uppercase">
              Experience
            </h2>
            <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white font-heading mt-2">
              Professional Internships
            </h3>
            <p className="text-sm text-slate-500 dark:text-gray-500 mt-2 max-w-xl mx-auto">
              Valuable industry experience gained through engineering internships, building client prototypes, and understanding cloud workflows.
            </p>
          </div>
        </ScrollReveal>

        {/* Timeline Stack */}
        <div className="space-y-8 max-w-4xl mx-auto">
          {internshipsData.map((intern, idx) => (
            <ScrollReveal key={intern.role} delay={idx * 0.1} direction="up">
              <GlowCard className="p-8 border border-slate-200/50 dark:border-white/5 hover:border-slate-300/50 dark:hover:border-white/10 transition-colors">
                
                {/* Header details */}
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 pb-6 border-b border-slate-200/60 dark:border-white/5">
                  <div className="space-y-1">
                    <h4 className="text-xl md:text-2xl font-extrabold font-heading text-slate-900 dark:text-white flex flex-wrap items-center gap-2">
                      <FiBriefcase className="text-indigo-600 dark:text-indigo-400 shrink-0" size={20} />
                      {intern.role}
                    </h4>
                    <p className="text-sm text-indigo-600 dark:text-indigo-300 font-semibold uppercase tracking-wider font-heading">
                      {intern.company}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-4 text-xs text-slate-500 dark:text-gray-500 font-mono">
                    <span className="flex items-center gap-1.5">
                      <FiCalendar /> {intern.duration}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <FiMapPin /> {intern.location}
                    </span>
                  </div>
                </div>

                {/* Highlights List */}
                <div className="mt-6 space-y-3">
                  {intern.highlights.map((bullet, index) => (
                    <div key={index} className="flex gap-3 text-xs md:text-sm text-slate-600 dark:text-gray-400 leading-relaxed items-start">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0 mt-2" />
                      <p>{bullet}</p>
                    </div>
                  ))}
                </div>

              </GlowCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

import { ScrollReveal } from '../ui/ScrollReveal';
import { GlowCard } from '../ui/GlowCard';
import { certificationsData } from '../../data/certifications';
import { FiAward } from 'react-icons/fi';

export function Certifications() {
  return (
    <section className="py-24 bg-slate-50 dark:bg-[#030305] relative overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section header */}
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-sm font-semibold tracking-[0.25em] text-indigo-600 dark:text-indigo-400 uppercase">
              Credentials
            </h2>
            <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white font-heading mt-2">
              Industry Certifications
            </h3>
            <p className="text-sm text-slate-500 dark:text-gray-500 mt-2 max-w-xl mx-auto">
              A record of ongoing self-directed learning, credential assessments, and technical skill validations.
            </p>
          </div>
        </ScrollReveal>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificationsData.map((cert, idx) => (
            <ScrollReveal key={cert.title} delay={idx * 0.08} direction="up">
              <GlowCard className="p-6 border border-slate-200/50 dark:border-white/5 flex flex-col justify-between h-full hover:border-slate-300/50 dark:hover:border-white/10 transition-colors">
                
                <div className="space-y-4">
                  {/* Icon badge */}
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                    <FiAward size={20} />
                  </div>
                  
                  <div>
                    <h4 className="text-base font-bold font-heading text-slate-900 dark:text-white line-clamp-2">
                      {cert.title}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-gray-400 font-medium mt-1">
                      {cert.issuer}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/60 dark:border-white/5 flex justify-between items-center text-[10px] text-slate-500 dark:text-gray-500 font-mono">
                  <span>Issued Date</span>
                  <span>{cert.date}</span>
                </div>

              </GlowCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

import { ScrollReveal } from '../ui/ScrollReveal';
import { GlowCard } from '../ui/GlowCard';

const steps = [
  {
    number: '01',
    title: 'Research & Discover',
    desc: 'Understanding user pain points through surveys and competitor audits. I build target personas and analyze information hierarchy first.',
  },
  {
    number: '02',
    title: 'User Flows & Mapping',
    desc: 'Documenting the logical step-by-step progression of user actions. This ensures a clean journey before visual details are designed.',
  },
  {
    number: '03',
    title: 'Wireframes & Structure',
    desc: 'Drafting low-fidelity layouts in Figma focusing purely on placement, hierarchy, and core element distributions.',
  },
  {
    number: '04',
    title: 'Visual UI Design',
    desc: 'Developing high-fidelity, polished screen screens with glassmorphic cards, curated typography, and responsive grid layouts.',
  },
  {
    number: '05',
    title: 'Code Hand-off',
    desc: 'Translating the final design into clean, structured React code using Tailwind CSS for layout styling and Framer Motion for micro-interactions.',
  },
];

export function DesignProcess() {
  return (
    <section className="py-24 bg-slate-50 dark:bg-[#030305] relative overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section header */}
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-sm font-semibold tracking-[0.25em] text-indigo-600 dark:text-indigo-400 uppercase">
              Methodology
            </h2>
            <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white font-heading mt-2">
              My Structured Design Process
            </h3>
          </div>
        </ScrollReveal>

        {/* Steps container */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative">
          
          {/* Connector line behind steps (desktop only) */}
          <div className="hidden md:block absolute top-16 left-8 right-8 h-[1px] bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-pink-500/20 -z-10" />

          {steps.map((step, idx) => (
            <ScrollReveal key={step.number} delay={idx * 0.1} direction="up">
              <GlowCard className="p-6 h-full border border-slate-200/50 dark:border-white/5 flex flex-col justify-between hover:border-slate-300/50 dark:hover:border-white/10 transition-colors">
                <div>
                  {/* Step indicator number */}
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center font-mono font-bold text-indigo-600 dark:text-indigo-400 text-sm mb-6">
                    {step.number}
                  </div>
                  
                  <h4 className="text-lg font-bold font-heading text-slate-900 dark:text-white mb-3">
                    {step.title}
                  </h4>
                </div>

                <p className="text-slate-600 dark:text-gray-400 text-xs md:text-sm leading-relaxed mt-4">
                  {step.desc}
                </p>
              </GlowCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

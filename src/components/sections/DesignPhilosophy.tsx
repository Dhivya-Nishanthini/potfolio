import { ScrollReveal } from '../ui/ScrollReveal';
import { GlowCard } from '../ui/GlowCard';
import { FiHeart, FiCpu, FiGrid } from 'react-icons/fi';

const philosophies = [
  {
    title: 'Empathy-First Visuals',
    desc: 'Designing interfaces with deep consideration for accessibility, readable typography hierarchy, and effortless navigation that serves real user needs.',
    icon: <FiHeart size={24} />,
    color: 'indigo',
  },
  {
    title: 'Code-Aware Design',
    desc: 'Ensuring that every Figma prototype holds structural logic, clean auto-layouts, and reusable tokens, making frontend development seamless and pixel-perfect.',
    icon: <FiCpu size={24} />,
    color: 'purple',
  },
  {
    title: 'Simplicity & Intent',
    desc: 'Stripping away decorative noise and distraction, allowing the content and core calls to action to stand out in their most functional form.',
    icon: <FiGrid size={24} />,
    color: 'pink',
  },
];

export function DesignPhilosophy() {
  return (
    <section className="py-24 bg-slate-50 dark:bg-[#030305] relative overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section header */}
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-sm font-semibold tracking-[0.25em] text-indigo-600 dark:text-indigo-400 uppercase">
              Design Philosophy
            </h2>
            <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white font-heading mt-2">
              Three pillars of my creative workflow
            </h3>
          </div>
        </ScrollReveal>

        {/* Philosophy grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {philosophies.map((p, idx) => (
            <ScrollReveal key={p.title} delay={idx * 0.1} direction="up">
              <GlowCard className="p-8 h-full flex flex-col justify-between border border-slate-200/50 dark:border-white/5 hover:border-slate-300/50 dark:hover:border-white/10 transition-colors">
                <div className="space-y-6">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    p.color === 'indigo' ? 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400' :
                    p.color === 'purple' ? 'bg-purple-500/10 text-purple-600 dark:text-purple-400' :
                    'bg-pink-500/10 text-pink-600 dark:text-pink-400'
                  }`}>
                    {p.icon}
                  </div>
                  
                  <h4 className="text-xl font-bold font-heading text-slate-900 dark:text-white">
                    {p.title}
                  </h4>
                </div>

                <p className="text-slate-600 dark:text-gray-400 text-sm leading-relaxed mt-6">
                  {p.desc}
                </p>
              </GlowCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

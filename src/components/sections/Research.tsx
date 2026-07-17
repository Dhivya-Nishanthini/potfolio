import { ScrollReveal } from '../ui/ScrollReveal';
import { GlowCard } from '../ui/GlowCard';
import { MagneticButton } from '../ui/MagneticButton';
import { FiArrowUpRight, FiShield } from 'react-icons/fi';

export function Research() {
  return (
    <section id="research" className="py-24 bg-white dark:bg-[#050508] relative overflow-hidden transition-colors duration-300">
      {/* Aurora glow background */}
      <div className="absolute bottom-[20%] right-[-10%] w-[35vw] h-[35vw] rounded-full aurora-glow-2 animate-pulse-slow filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section header */}
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-sm font-semibold tracking-[0.25em] text-indigo-600 dark:text-indigo-400 uppercase">
              Publications & Research
            </h2>
            <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white font-heading mt-2">
              IEEE Conference Paper
            </h3>
            <p className="text-sm text-slate-500 dark:text-gray-500 mt-2 max-w-xl mx-auto">
              Academic research exploration combining deep learning frameworks (Graph Neural Networks & Transformers) to secure IoT ecosystems.
            </p>
          </div>
        </ScrollReveal>

        {/* Highlight Card */}
        <div className="max-w-4xl mx-auto">
          <ScrollReveal direction="up">
            <GlowCard className="p-8 md:p-12 border border-slate-200/50 dark:border-white/5 hover:border-slate-300/50 dark:hover:border-white/10 transition-all">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Left detail elements */}
                <div className="lg:col-span-8 space-y-6">
                  {/* Paper index details */}
                  <div className="flex flex-wrap gap-3 items-center">
                    <span className="text-[10px] bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-100 dark:border-indigo-500/25 px-2.5 py-1 rounded-full text-indigo-600 dark:text-indigo-300 font-semibold tracking-wider uppercase font-mono">
                      IEEE Xplore Indexed
                    </span>
                    <span className="text-[10px] bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-100 dark:border-emerald-500/25 px-2.5 py-1 rounded-full text-emerald-600 dark:text-emerald-300 font-semibold tracking-wider uppercase font-mono">
                      First Author
                    </span>
                  </div>

                  {/* Title */}
                  <h4 className="text-2xl md:text-3xl font-extrabold font-heading text-slate-900 dark:text-white leading-tight">
                    "Real-Time Intrusion Detection in IoT Networks Using GNN and Transformer Models"
                  </h4>

                  {/* Summary Abstract */}
                  <p className="text-slate-600 dark:text-gray-400 text-sm md:text-base leading-relaxed">
                    This paper introduces a hybrid deep learning model combining Graph Neural Networks (GNN) and Transformer architectures. By mapping network telemetry logs into custom spatial-temporal graphs, we capture relational node topologies and analyze sequence telemetry histories, demonstrating improved detection metrics against classical cyber intrusions.
                  </p>

                  {/* Actions */}
                  <div className="pt-4">
                    <MagneticButton href="https://ieeexplore.ieee.org/document/11308629/">
                      <span className="flex items-center gap-2 px-6 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-heading font-semibold text-sm rounded-xl transition-all shadow-md shadow-indigo-600/15 cursor-pointer">
                        Read on IEEE Xplore <FiArrowUpRight />
                      </span>
                    </MagneticButton>
                  </div>
                </div>

                {/* Right decorative visual card details */}
                <div className="lg:col-span-4 flex flex-col gap-4 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/5 rounded-xl p-6 h-full justify-between">
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-650 dark:text-purple-400">
                      <FiShield size={24} />
                    </div>
                    <h5 className="text-sm font-bold font-heading text-slate-905 dark:text-white">Research Focus Areas</h5>
                  </div>

                  <ul className="space-y-2 mt-4 text-xs text-slate-600 dark:text-gray-400">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                      Graph Neural Networks (GNN)
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                      Attention & Transformer Models
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                      IoT Cyber Security
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                      Anomaly Telemetry Detection
                    </li>
                  </ul>
                </div>

              </div>
            </GlowCard>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

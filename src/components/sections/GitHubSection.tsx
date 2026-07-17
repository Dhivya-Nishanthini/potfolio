import { ScrollReveal } from '../ui/ScrollReveal';
import { GlowCard } from '../ui/GlowCard';
import { MagneticButton } from '../ui/MagneticButton';
import { FiGithub, FiArrowUpRight, FiGitPullRequest, FiStar, FiActivity } from 'react-icons/fi';

export function GitHubSection() {
  return (
    <section className="py-24 bg-slate-50 dark:bg-[#030305] relative overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-sm font-semibold tracking-[0.25em] text-indigo-600 dark:text-indigo-400 uppercase">
              Open Source
            </h2>
            <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white font-heading mt-2">
              GitHub Activities
            </h3>
            <p className="text-sm text-slate-500 dark:text-gray-500 mt-2 max-w-xl mx-auto">
              Exploring recent code repositories, open contribution commits, and design layouts translated into live code.
            </p>
          </div>
        </ScrollReveal>

        <div className="max-w-4xl mx-auto">
          <ScrollReveal direction="up">
            <GlowCard className="p-8 md:p-10 border border-slate-200/50 dark:border-white/5 flex flex-col justify-between items-center text-center space-y-8 hover:border-slate-300/50 dark:hover:border-white/10 transition-all">
              
              {/* GitHub header profile layout */}
              <div className="space-y-4 max-w-lg">
                <div className="w-16 h-16 rounded-full bg-slate-200/50 border border-slate-300/30 text-slate-800 dark:bg-white/5 dark:border-white/10 dark:text-white flex items-center justify-center mx-auto">
                  <FiGithub size={32} />
                </div>
                
                <h4 className="text-xl md:text-2xl font-bold font-heading text-slate-900 dark:text-white">
                  @Dhivya-Nishanthini
                </h4>
                
                <p className="text-slate-600 dark:text-gray-400 text-sm md:text-base leading-relaxed">
                  I regularly publish open source concepts, React projects, database managers, and deep learning algorithms on my profile. Feel free to clone repositories, explore code flows, or open pull requests!
                </p>
              </div>

              {/* Decorative Mock Stats */}
              <div className="grid grid-cols-3 gap-4 md:gap-8 w-full max-w-xl py-6 border-y border-slate-200/60 dark:border-white/5 text-center">
                <div className="space-y-1">
                  <div className="flex items-center justify-center gap-1.5 text-indigo-655 dark:text-indigo-400">
                    <FiActivity size={16} />
                    <span className="text-lg font-extrabold font-heading text-slate-900 dark:text-white">20+</span>
                  </div>
                  <p className="text-[10px] text-slate-500 dark:text-gray-500 uppercase tracking-widest font-bold">Repositories</p>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-center gap-1.5 text-indigo-655 dark:text-indigo-400">
                    <FiGitPullRequest size={16} />
                    <span className="text-lg font-extrabold font-heading text-slate-900 dark:text-white">100+</span>
                  </div>
                  <p className="text-[10px] text-slate-500 dark:text-gray-500 uppercase tracking-widest font-bold">Contributions</p>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-center gap-1.5 text-indigo-655 dark:text-indigo-400">
                    <FiStar size={16} />
                    <span className="text-lg font-extrabold font-heading text-slate-900 dark:text-white">15+</span>
                  </div>
                  <p className="text-[10px] text-slate-500 dark:text-gray-500 uppercase tracking-widest font-bold">Stars Earned</p>
                </div>
              </div>

              {/* View Profile CTA */}
              <div>
                <MagneticButton href="https://github.com/Dhivya-Nishanthini">
                  <span className="flex items-center gap-2 px-6 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-heading font-semibold text-sm rounded-xl transition-all shadow-md shadow-indigo-600/15 cursor-pointer">
                    Explore Repositories <FiArrowUpRight />
                  </span>
                </MagneticButton>
              </div>

            </GlowCard>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

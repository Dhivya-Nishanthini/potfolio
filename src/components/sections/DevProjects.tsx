import { ScrollReveal } from '../ui/ScrollReveal';
import { TiltCard } from '../ui/TiltCard';
import { GlowCard } from '../ui/GlowCard';
import { devProjects } from '../../data/projects';
import { FiGithub } from 'react-icons/fi';

export function DevProjects() {
  return (
    <section id="projects" className="py-24 bg-slate-50 dark:bg-[#030305] relative overflow-hidden transition-colors duration-300">
      {/* Background aurora */}
      <div className="absolute top-[60%] left-[-10%] w-[35vw] h-[35vw] rounded-full aurora-glow-1 animate-pulse-slow filter blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section header */}
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-sm font-semibold tracking-[0.25em] text-indigo-600 dark:text-indigo-400 uppercase">
              Engineering
            </h2>
            <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white font-heading mt-2">
              Featured Development Projects
            </h3>
            <p className="text-sm text-slate-500 dark:text-gray-500 mt-2 max-w-xl mx-auto">
              Production-ready web applications, machine learning tools, and database frameworks designed with modern technologies.
            </p>
          </div>
        </ScrollReveal>

        {/* Development projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {devProjects.map((project, idx) => (
            <ScrollReveal key={project.id} delay={idx * 0.1} direction="up">
              <TiltCard className="h-full">
                <GlowCard className="p-8 h-full border border-slate-200/50 dark:border-white/5 flex flex-col justify-between hover:border-slate-300/50 dark:hover:border-white/10 transition-colors">
                  <div className="space-y-6">
                    {/* Header: Title and GitHub Link */}
                    <div className="flex justify-between items-start gap-4">
                      <h4 className="text-xl md:text-2xl font-extrabold font-heading text-slate-900 dark:text-white">
                        {project.title}
                      </h4>
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 rounded-full bg-slate-200/50 hover:bg-slate-200 border border-slate-300/30 text-slate-500 hover:text-slate-800 dark:bg-white/5 dark:border-white/5 dark:hover:bg-white/10 dark:text-gray-400 dark:hover:text-white flex items-center justify-center transition-colors focus-ring cursor-pointer"
                          aria-label={`View ${project.title} on GitHub`}
                        >
                          <FiGithub size={18} />
                        </a>
                      )}
                    </div>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span key={tag} className="text-[10px] bg-indigo-5 dark:bg-indigo-500/10 border border-indigo-100 dark:border-indigo-500/20 px-2 py-0.5 rounded text-indigo-600 dark:text-indigo-300 font-semibold uppercase font-mono tracking-wider">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Description */}
                    <p className="text-slate-600 dark:text-gray-400 text-sm leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Bullet Highlights */}
                  <div className="mt-8 border-t border-slate-200/60 dark:border-white/5 pt-6 space-y-2">
                    {project.details.map((detail, index) => (
                      <div key={index} className="flex gap-2 text-xs text-slate-600 dark:text-gray-400 leading-relaxed items-start">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0 mt-1.5" />
                        <p>{detail}</p>
                      </div>
                    ))}
                  </div>

                </GlowCard>
              </TiltCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ScrollReveal } from '../ui/ScrollReveal';
import { GlowCard } from '../ui/GlowCard';
import { skillsData } from '../../data/skills';

type Category = 'All' | 'Design' | 'Frontend' | 'Backend' | 'Tools & Methods';

const categories: Category[] = ['All', 'Design', 'Frontend', 'Backend', 'Tools & Methods'];

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');

  const filteredSkills = selectedCategory === 'All'
    ? skillsData
    : skillsData.filter(skill => skill.category === selectedCategory);

  return (
    <section id="skills" className="py-24 bg-white dark:bg-[#050508] relative overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section header */}
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-sm font-semibold tracking-[0.25em] text-indigo-600 dark:text-indigo-400 uppercase">
              Skills
            </h2>
            <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white font-heading mt-2">
              My Technical & Creative Toolkit
            </h3>
          </div>
        </ScrollReveal>

        {/* Category filters */}
        <ScrollReveal delay={0.1}>
          <div className="flex flex-wrap justify-center gap-2 mb-12 max-w-2xl mx-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`focus-ring px-5 py-2 text-xs font-heading font-semibold uppercase tracking-wider rounded-full border transition-all duration-300 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-600/15'
                    : 'bg-slate-200/50 border-slate-200/50 text-slate-600 hover:text-slate-900 dark:bg-white/5 dark:border-white/5 dark:text-gray-400 dark:hover:text-white dark:hover:border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Skills grid */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
        >
          {filteredSkills.map((skill, idx) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, delay: idx * 0.02 }}
              key={skill.name}
            >
              <GlowCard className="p-4 flex flex-col justify-center items-center text-center h-28 border border-slate-200/50 dark:border-white/5 hover:border-slate-300/50 dark:hover:border-white/10 transition-colors">
                <span className="text-xs text-slate-500 dark:text-gray-500 uppercase tracking-widest block font-medium">
                  {skill.category}
                </span>
                <span className="text-sm md:text-base font-bold text-slate-900 dark:text-white font-heading mt-2 block">
                  {skill.name}
                </span>

                {/* Progress dot / bar indication */}
                <div className="w-12 h-1 bg-slate-200/55 dark:bg-white/5 rounded-full overflow-hidden mt-3">
                  <div
                    className="h-full bg-gradient-to-r from-indigo-500 to-purple-500"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

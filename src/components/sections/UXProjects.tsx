import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ScrollReveal } from '../ui/ScrollReveal';
import { TiltCard } from '../ui/TiltCard';
import { GlowCard } from '../ui/GlowCard';
import { uxProjects } from '../../data/projects';
import type { CaseStudy } from '../../data/projects';
import { FiX, FiCheck, FiArrowRight, FiInfo } from 'react-icons/fi';

export function UXProjects() {
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(null);

  const openModal = (study: CaseStudy) => {
    setActiveStudy(study);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setActiveStudy(null);
    document.body.style.overflow = 'unset';
  };

  return (
    <section id="case-studies" className="py-24 bg-white dark:bg-[#050508] relative overflow-hidden transition-colors duration-300">
      {/* Glow backing */}
      <div className="absolute top-[30%] right-0 w-[30vw] h-[30vw] rounded-full aurora-glow-3 animate-pulse-slow filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section header */}
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-sm font-semibold tracking-[0.25em] text-indigo-600 dark:text-indigo-400 uppercase">
              UI/UX Portfolio
            </h2>
            <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white font-heading mt-2">
              Concept Case Studies
            </h3>
            <p className="text-sm text-slate-500 dark:text-gray-500 mt-2 max-w-xl mx-auto">
              A collection of mobile & web interface concepts detailing research, architecture, and high-fidelity mockups.
            </p>
          </div>
        </ScrollReveal>

        {/* Case Studies grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {uxProjects.map((study, idx) => (
            <ScrollReveal key={study.id} delay={idx * 0.15} direction="up">
              <TiltCard className="h-full">
                <GlowCard className="h-full border border-slate-200/50 dark:border-white/5 flex flex-col justify-between overflow-hidden">
                  
                  {/* Mockup visual display */}
                  <div className="relative h-48 sm:h-64 overflow-hidden bg-slate-950">
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-50 dark:from-[#050508] to-transparent z-10 transition-colors duration-300" />
                    
                    {/* Concept badge overlay */}
                    <div className="absolute top-4 left-4 z-20 bg-[#0c0a09] border border-white/10 px-2.5 py-1 rounded-full text-[10px] text-gray-400 font-bold uppercase tracking-widest font-mono">
                      Concept Case Study
                    </div>

                    <img
                      src={study.image}
                      alt={study.title}
                      className="w-full h-full object-cover opacity-60 hover:scale-105 transition-transform duration-700"
                    />
                  </div>

                  {/* Description details */}
                  <div className="p-6 sm:p-8 space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {study.tags.map((tag) => (
                        <span key={tag} className="text-[10px] bg-indigo-50 dark:bg-white/5 border border-indigo-100 dark:border-white/5 px-2.5 py-1 rounded-full text-indigo-600 dark:text-indigo-300 font-semibold tracking-wider uppercase">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <h4 className="text-2xl font-bold font-heading text-slate-900 dark:text-white">
                      {study.title}
                    </h4>

                    <p className="text-slate-600 dark:text-gray-400 text-sm leading-relaxed line-clamp-3">
                      {study.overview}
                    </p>

                    <button
                      onClick={() => openModal(study)}
                      className="group/btn text-xs font-bold font-heading uppercase text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 flex items-center gap-2 transition-all clickable cursor-pointer"
                    >
                      Read Case Study
                      <FiArrowRight className="transform group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </GlowCard>
              </TiltCard>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Case Study Detail Modal Overlay */}
      <AnimatePresence>
        {activeStudy && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-900/80 dark:bg-[#030305]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 30 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="glass-card w-full max-w-4xl rounded-2xl overflow-hidden max-h-[85vh] flex flex-col border border-slate-200 dark:border-white/10"
            >
              {/* Modal header details */}
              <div className="flex justify-between items-center px-6 py-4 border-b border-slate-200/50 dark:border-white/5 bg-slate-50 dark:bg-white/5">
                <div>
                  <span className="text-[10px] text-indigo-600 dark:text-indigo-400 uppercase tracking-widest font-bold">
                    Concept Presentation
                  </span>
                  <h3 className="text-xl md:text-2xl font-extrabold text-slate-955 dark:text-white font-heading">
                    {activeStudy.title}
                  </h3>
                </div>
                <button
                  onClick={closeModal}
                  className="w-10 h-10 rounded-full bg-slate-200/50 hover:bg-slate-200 border border-slate-300/30 text-slate-500 hover:text-slate-800 dark:bg-white/5 dark:border-white/5 dark:hover:bg-white/10 dark:text-gray-400 dark:hover:text-white flex items-center justify-center transition-colors focus-ring cursor-pointer"
                  aria-label="Close modal"
                >
                  <FiX size={20} />
                </button>
              </div>

              {/* Modal Body Content */}
              <div className="p-6 md:p-8 overflow-y-auto space-y-8 text-left">
                
                {/* Concept Banner alert */}
                <div className="flex gap-3 bg-amber-500/10 border border-amber-500/20 p-4 rounded-xl text-amber-800 dark:text-amber-200 text-xs md:text-sm">
                  <FiInfo size={18} className="shrink-0 mt-0.5" />
                  <p>
                    <strong>Concept Presentation:</strong> This is a custom UX layout concept designed to demonstrate user flow mapping, layout hierarchy, and user research. All user data, metrics, and workflows represented are structured for demonstration purposes.
                  </p>
                </div>

                {/* Grid metadata */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-4 border-y border-slate-200/50 dark:border-white/5">
                  <div>
                    <h5 className="text-[10px] text-slate-500 dark:text-gray-500 uppercase tracking-widest font-bold">My Role</h5>
                    <p className="text-sm font-semibold text-slate-800 dark:text-gray-200 mt-1">{activeStudy.role}</p>
                  </div>
                  <div>
                    <h5 className="text-[10px] text-slate-500 dark:text-gray-500 uppercase tracking-widest font-bold">Duration</h5>
                    <p className="text-sm font-semibold text-slate-800 dark:text-gray-200 mt-1">2 Weeks (Concept Design)</p>
                  </div>
                  <div>
                    <h5 className="text-[10px] text-slate-500 dark:text-gray-500 uppercase tracking-widest font-bold">Target Users</h5>
                    <p className="text-sm font-semibold text-slate-800 dark:text-gray-200 mt-1">{activeStudy.targetUsers}</p>
                  </div>
                </div>

                {/* Problem & Goal */}
                <div className="space-y-3">
                  <h4 className="text-lg font-bold font-heading text-slate-900 dark:text-white">The Problem Statement</h4>
                  <p className="text-slate-700 dark:text-gray-300 text-sm leading-relaxed">{activeStudy.problem}</p>
                </div>

                {/* Research Insights */}
                <div className="space-y-3">
                  <h4 className="text-lg font-bold font-heading text-slate-900 dark:text-white">User Research & Insights</h4>
                  <p className="text-slate-700 dark:text-gray-300 text-sm leading-relaxed">{activeStudy.research}</p>
                </div>

                {/* User Flow Progression */}
                <div className="space-y-3">
                  <h4 className="text-lg font-bold font-heading text-slate-900 dark:text-white">Logical User Flow</h4>
                  <div className="space-y-2">
                    {activeStudy.userFlow.map((flow, index) => (
                      <div key={index} className="flex items-center gap-3 text-xs md:text-sm text-slate-700 dark:text-gray-300 bg-slate-50 dark:bg-white/5 px-4 py-3 rounded-lg border border-slate-200/50 dark:border-white/5">
                        <span className="w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-mono font-bold text-[10px]">
                          {index + 1}
                        </span>
                        {flow}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Wireframes & Ideation */}
                <div className="space-y-3">
                  <h4 className="text-lg font-bold font-heading text-slate-900 dark:text-white">Wireframes & Structural Architecture</h4>
                  <p className="text-slate-700 dark:text-gray-300 text-sm leading-relaxed">{activeStudy.wireframes}</p>
                </div>

                {/* Design decisions & Colors */}
                <div className="space-y-3">
                  <h4 className="text-lg font-bold font-heading text-slate-900 dark:text-white">UI Design Decisions</h4>
                  <p className="text-slate-700 dark:text-gray-300 text-sm leading-relaxed">{activeStudy.designDecisions}</p>
                </div>

                {/* High fidelity prototype result */}
                <div className="space-y-3">
                  <h4 className="text-lg font-bold font-heading text-slate-900 dark:text-white">Final UI & Interactions</h4>
                  <p className="text-slate-700 dark:text-gray-300 text-sm leading-relaxed">{activeStudy.finalUi}</p>
                </div>

                {/* Outcome & Key takeaway */}
                <div className="space-y-3">
                  <h4 className="text-lg font-bold font-heading text-emerald-600 dark:text-emerald-400 flex items-center gap-2">
                    <FiCheck /> Concept Outcome
                  </h4>
                  <p className="text-slate-700 dark:text-gray-300 text-sm leading-relaxed">{activeStudy.outcome}</p>
                </div>

              </div>

              {/* Modal footer close */}
              <div className="px-6 py-4 border-t border-slate-200/50 dark:border-white/5 bg-slate-50 dark:bg-white/5 flex justify-end">
                <button
                  onClick={closeModal}
                  className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-heading font-semibold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md shadow-indigo-600/10 focus-ring cursor-pointer"
                >
                  Close Case Study
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

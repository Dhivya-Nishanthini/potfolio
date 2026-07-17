import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MagneticButton } from '../ui/MagneticButton';
import { FiArrowRight, FiDownload, FiMessageSquare } from 'react-icons/fi';

const roles = [
  'UI/UX Designer',
  'Full Stack Engineer',
  'Frontend Developer',
  'Product Designer',
  'Creative Problem Solver',
];

export function Hero() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen relative flex items-center justify-center pt-24 pb-12 overflow-hidden bg-slate-50 dark:bg-[#030305] transition-colors duration-300"
    >
      {/* Background Aurora Glows */}
      <div className="absolute top-[10%] left-[5%] w-[40vw] h-[40vw] rounded-full aurora-glow-1 animate-pulse-slow filter blur-[80px]" />
      <div className="absolute bottom-[10%] right-[5%] w-[45vw] h-[45vw] rounded-full aurora-glow-2 animate-pulse-slow filter blur-[90px] [animation-delay:2s]" />
      <div className="absolute top-[40%] left-[50%] -translate-x-1/2 w-[35vw] h-[35vw] rounded-full aurora-glow-3 animate-pulse-slow filter blur-[100px] [animation-delay:4s]" />

      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.015)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
        {/* Left Text details */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
          
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/5 dark:bg-white/5 border border-slate-900/10 dark:border-white/10 text-xs font-medium tracking-wide text-indigo-600 dark:text-indigo-300"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="w-2 h-2 rounded-full bg-emerald-400 absolute" />
            Available for Internships & Full-time Roles
          </motion.div>

          {/* Main Title */}
          <div className="space-y-2 w-full">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-slate-500 dark:text-gray-400 font-heading text-lg md:text-xl font-medium tracking-widest uppercase"
            >
              Hello, I'm
            </motion.h2>
            
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-4xl md:text-6xl lg:text-7xl font-extrabold font-heading text-slate-900 dark:text-white tracking-tight leading-none"
            >
              Dhivya Nishanthini S
            </motion.h1>

            {/* Rotating Role Text */}
            <div className="h-12 md:h-16 flex items-center justify-center lg:justify-start overflow-hidden mt-2">
              <AnimatePresence mode="wait">
                <motion.span
                  key={roles[currentRoleIndex]}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 18 }}
                  className="text-2xl md:text-4xl font-bold text-gradient-indigo font-heading block"
                >
                  {roles[currentRoleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-base md:text-lg text-slate-600 dark:text-gray-400 max-w-xl font-light leading-relaxed"
          >
            “I design thoughtful digital experiences and build scalable web applications that combine usability, creativity, and clean engineering.”
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap justify-center lg:justify-start gap-4 mt-4 w-full"
          >
            <MagneticButton href="#case-studies">
              <span className="flex items-center gap-2 px-6 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-heading font-semibold text-sm rounded-xl transition-all shadow-lg shadow-indigo-600/20 border border-indigo-500/50 cursor-pointer">
                View Projects <FiArrowRight />
              </span>
            </MagneticButton>

            <MagneticButton href="https://drive.google.com/file/d/12iZV6HtHlt_W6uBz66NM9KWyZMVimJHt/view?usp=sharing" download>
              <span className="flex items-center gap-2 px-6 py-3.5 bg-slate-200/55 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-800 dark:text-gray-200 font-heading font-semibold text-sm rounded-xl transition-all border border-slate-200 dark:border-white/10 cursor-pointer">
                Download Resume <FiDownload />
              </span>
            </MagneticButton>

            <MagneticButton href="#contact">
              <span className="flex items-center gap-2 px-6 py-3.5 bg-transparent hover:bg-slate-200/30 dark:hover:bg-white/5 text-slate-500 hover:text-slate-800 dark:text-gray-400 dark:hover:text-gray-200 font-heading font-semibold text-sm rounded-xl transition-all cursor-pointer">
                Contact Me <FiMessageSquare />
              </span>
            </MagneticButton>
          </motion.div>
        </div>

        {/* Right Glass Portrait Frame */}
        <div className="lg:col-span-5 flex justify-center items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative w-72 h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 group"
          >
            {/* Spinning Conic Glow Border */}
            <div className="absolute inset-[-4px] rounded-[32px] bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-60 blur-[2px] animate-spin-glow -z-10" />

            {/* Pulsing Outer Rings */}
            <div className="absolute inset-[-16px] rounded-[40px] border border-indigo-500/10 dark:border-indigo-500/10 animate-pulse [animation-duration:3s]" />
            <div className="absolute inset-[-32px] rounded-[48px] border border-purple-500/10 dark:border-purple-500/5 animate-pulse [animation-duration:5s] [animation-delay:1s]" />

            {/* Glass container */}
            <div className="w-full h-full glass-card rounded-[28px] overflow-hidden p-3 relative flex items-center justify-center animate-float">
              
              {/* Profile Image - stylized container */}
              <div className="w-full h-full rounded-[20px] overflow-hidden relative bg-slate-100 dark:bg-[#09090f] flex items-center justify-center">
                {/* Visual grid inside */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.03)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:16px_16px] z-10" />

                {/* Main avatar SVG placeholder or real profile if it can load */}
                <img
                  src="/profile.jpg"
                  alt="Dhivya Nishanthini S"
                  className="w-full h-full object-cover relative z-20 mix-blend-normal opacity-90 transition-transform duration-700 group-hover:scale-105"
                  onError={(e) => {
                    // Fallback to high quality SVG avatar illustration if file fails to load
                    e.currentTarget.style.display = 'none';
                    const parent = e.currentTarget.parentElement;
                    if (parent) {
                      const svg = document.getElementById('svg-avatar');
                      if (svg) svg.classList.remove('hidden');
                    }
                  }}
                />

                {/* SVG Avatar Fallback */}
                <svg
                  id="svg-avatar"
                  className="hidden w-2/3 h-2/3 text-gray-500 z-20 animate-pulse"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                  />
                </svg>

                {/* Decorative border */}
                <div className="absolute inset-0 border border-slate-200/50 dark:border-white/10 rounded-[20px] pointer-events-none z-30" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

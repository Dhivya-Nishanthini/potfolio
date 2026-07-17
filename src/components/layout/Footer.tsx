import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-slate-100 dark:bg-[#050508] border-t border-slate-200/50 dark:border-white/5 py-12 relative overflow-hidden transition-colors duration-300">
      {/* Background radial gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(99,102,241,0.03)_0%,transparent_50%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
        {/* Left branding */}
        <div className="text-center md:text-left">
          <h4 className="font-heading font-extrabold text-xl tracking-wider text-slate-900 dark:text-white">
            DHIVYA NISHANTHINI S
          </h4>
          <p className="text-xs text-slate-500 dark:text-gray-500 mt-1 uppercase tracking-widest">
            UI/UX DESIGNER & FULL STACK ENGINEER
          </p>
        </div>

        {/* Center links */}
        <div className="flex flex-wrap justify-center gap-6 text-xs text-slate-500 dark:text-gray-400 uppercase tracking-widest font-semibold">
          <a href="#about" className="hover:text-slate-900 dark:hover:text-white transition-colors">About</a>
          <a href="#skills" className="hover:text-slate-900 dark:hover:text-white transition-colors">Skills</a>
          <a href="#case-studies" className="hover:text-slate-900 dark:hover:text-white transition-colors">Case Studies</a>
          <a href="#projects" className="hover:text-slate-900 dark:hover:text-white transition-colors">Projects</a>
          <a href="#contact" className="hover:text-slate-900 dark:hover:text-white transition-colors">Contact</a>
        </div>

        {/* Right socials */}
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/Dhivya-Nishanthini"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full border border-slate-300 dark:border-white/10 flex items-center justify-center text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-white/20 transition-all cursor-pointer"
            aria-label="GitHub"
          >
            <FiGithub size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/dhivya-nishanthini-s-175a39375/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full border border-slate-300 dark:border-white/10 flex items-center justify-center text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-white/20 transition-all cursor-pointer"
            aria-label="LinkedIn"
          >
            <FiLinkedin size={18} />
          </a>
          <a
            href="mailto:dhivya90430@gmail.com"
            className="w-10 h-10 rounded-full border border-slate-300 dark:border-white/10 flex items-center justify-center text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-white/20 transition-all cursor-pointer"
            aria-label="Email"
          >
            <FiMail size={18} />
          </a>
        </div>
      </div>

      {/* Underline copyright */}
      <div className="max-w-7xl mx-auto px-6 mt-12 pt-6 border-t border-slate-200/50 dark:border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500 dark:text-gray-500 relative z-10">
        <p>&copy; {currentYear} Dhivya Nishanthini S. All rights reserved.</p>
        <p className="flex items-center gap-1.5">
          <span>Designed & Built with</span>
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 inline-block animate-pulse" />
          <span>React & Tailwind</span>
        </p>
      </div>
    </footer>
  );
}

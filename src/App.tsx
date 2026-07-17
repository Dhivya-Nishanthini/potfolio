import { useState, useEffect } from 'react';
import { useLenis } from './hooks/useLenis';
import { useMouseGlow } from './hooks/useMouseGlow';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { DesignPhilosophy } from './components/sections/DesignPhilosophy';
import { Skills } from './components/sections/Skills';
import { DesignProcess } from './components/sections/DesignProcess';
import { UXProjects } from './components/sections/UXProjects';
import { DevProjects } from './components/sections/DevProjects';
import { Internships } from './components/sections/Internships';
import { Certifications } from './components/sections/Certifications';
import { Research } from './components/sections/Research';
import { GitHubSection } from './components/sections/GitHubSection';
import { Contact } from './components/sections/Contact';
import { AnimatedCursor } from './components/ui/AnimatedCursor';
import { PageLoader } from './components/ui/PageLoader';
import { InteractiveStarfield } from './components/ui/InteractiveStarfield';
import { TextMarquee } from './components/ui/TextMarquee';

function App() {
  // Initialize Smooth Scrolling
  useLenis();

  // Track global mouse glow
  const glow = useMouseGlow();

  // Dark/Light Theme management state
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved === 'dark' || saved === 'light') return saved;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'dark';
  });

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <>
      {/* Page Loading Splash */}
      <PageLoader />

      {/* Interactive Starfield Background */}
      <InteractiveStarfield />

      {/* Custom Mouse Cursor */}
      <AnimatedCursor />

      {/* Global Mouse Follow Glow */}
      <div
        className="pointer-events-none fixed inset-0 z-30 opacity-30 transition-opacity duration-300 hidden lg:block"
        style={{
          background: `radial-gradient(600px circle at ${glow.x}px ${glow.y}px, rgba(99, 102, 241, 0.08), transparent 80%)`,
        }}
      />

      {/* Layout Content wrapper */}
      <div className="bg-slate-50 dark:bg-[#030305] min-h-screen text-slate-800 dark:text-gray-100 selection:bg-indigo-600 selection:text-white relative overflow-hidden bg-grain transition-colors duration-300">
        
        {/* Navigation bar with theme toggle */}
        <Navbar theme={theme} toggleTheme={toggleTheme} />

        {/* Sections */}
        <main>
          <Hero />
          <TextMarquee />
          <About />
          <DesignPhilosophy />
          <Skills />
          <DesignProcess />
          <UXProjects />
          <DevProjects />
          <Internships />
          <Certifications />
          <Research />
          <GitHubSection />
          <Contact />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </>
  );
}

export default App;

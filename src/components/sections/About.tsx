import { ScrollReveal } from '../ui/ScrollReveal';
import { GlowCard } from '../ui/GlowCard';
import { FiMapPin, FiBookOpen, FiAward, FiCompass } from 'react-icons/fi';

export function About() {
  return (
    <section id="about" className="py-24 bg-white dark:bg-[#050508] relative overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section header */}
        <ScrollReveal>
          <div className="text-center md:text-left mb-16">
            <h2 className="text-sm font-semibold tracking-[0.25em] text-indigo-500 dark:text-indigo-400 uppercase">
              About Me
            </h2>
            <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white font-heading mt-2">
              Bridging the gap between Design & Code
            </h3>
          </div>
        </ScrollReveal>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left: Bio writeup */}
          <div className="lg:col-span-7 space-y-6">
            <ScrollReveal delay={0.1}>
              <p className="text-slate-700 dark:text-gray-300 text-base md:text-lg leading-relaxed font-light">
                I am a final-year **Computer and Communication Engineering** student at **VSB Engineering College**, with a deep passion for designing elegant user experiences and building robust full-stack applications. My goal is to create products that are not only visually captivating but also technically sound, highly performant, and accessible to everyone.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="text-slate-600 dark:text-gray-400 text-sm md:text-base leading-relaxed">
                By combining **UI/UX Design** methodologies with robust **Full Stack Engineering**, I design layouts that communicate clearly, and implement them using modern technologies. My studies have also introduced me to Cloud Computing frameworks, Machine Learning algorithms, and genetic analytics research, giving me a broad understanding of modern technology systems.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <p className="text-slate-600 dark:text-gray-400 text-sm md:text-base leading-relaxed">
                Whether creating low-fidelity wireframes in Figma, deploying backend database models, or optimizing code performance, I treat each project with a commitment to usability, clean syntax, and detail.
              </p>
            </ScrollReveal>
          </div>

          {/* Right: Quick facts grid */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Fact Card 1 */}
            <ScrollReveal delay={0.1} direction="left">
              <GlowCard className="p-6 h-full flex flex-col justify-between">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-500 dark:text-indigo-400 mb-4">
                  <FiBookOpen size={20} />
                </div>
                <div>
                  <h4 className="text-xs text-slate-500 dark:text-gray-500 uppercase tracking-wider font-semibold">Education</h4>
                  <p className="text-sm font-heading font-semibold text-slate-900 dark:text-white mt-1">B.E. Computer & Communication</p>
                  <p className="text-xs text-slate-500 dark:text-gray-400 mt-0.5">VSB Engineering College, Karur</p>
                </div>
              </GlowCard>
            </ScrollReveal>

            {/* Fact Card 2 */}
            <ScrollReveal delay={0.2} direction="left">
              <GlowCard className="p-6 h-full flex flex-col justify-between">
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-500 dark:text-purple-400 mb-4">
                  <FiAward size={20} />
                </div>
                <div>
                  <h4 className="text-xs text-slate-500 dark:text-gray-500 uppercase tracking-wider font-semibold">Academic Record</h4>
                  <p className="text-sm font-heading font-semibold text-slate-900 dark:text-white mt-1">8.13 CGPA</p>
                  <p className="text-xs text-slate-500 dark:text-gray-400 mt-0.5">Undergraduate studies average</p>
                </div>
              </GlowCard>
            </ScrollReveal>

            {/* Fact Card 3 */}
            <ScrollReveal delay={0.3} direction="left">
              <GlowCard className="p-6 h-full flex flex-col justify-between">
                <div className="w-10 h-10 rounded-xl bg-pink-500/10 flex items-center justify-center text-pink-500 dark:text-pink-400 mb-4">
                  <FiMapPin size={20} />
                </div>
                <div>
                  <h4 className="text-xs text-slate-500 dark:text-gray-500 uppercase tracking-wider font-semibold">Location</h4>
                  <p className="text-sm font-heading font-semibold text-slate-900 dark:text-white mt-1">Coimbatore, India</p>
                  <p className="text-xs text-slate-500 dark:text-gray-400 mt-0.5">Tamil Nadu, IN</p>
                </div>
              </GlowCard>
            </ScrollReveal>

            {/* Fact Card 4 */}
            <ScrollReveal delay={0.4} direction="left">
              <GlowCard className="p-6 h-full flex flex-col justify-between">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 dark:text-emerald-400 mb-4">
                  <FiCompass size={20} />
                </div>
                <div>
                  <h4 className="text-xs text-slate-500 dark:text-gray-500 uppercase tracking-wider font-semibold">Interests</h4>
                  <p className="text-sm font-heading font-semibold text-slate-900 dark:text-white mt-1">UI/UX & Full Stack</p>
                  <p className="text-xs text-slate-500 dark:text-gray-400 mt-0.5">ML, Cloud Computing & IoT</p>
                </div>
              </GlowCard>
            </ScrollReveal>

          </div>

        </div>
      </div>
    </section>
  );
}

export function TextMarquee() {
  const items = [
    'UI/UX DESIGN',
    'FULL STACK ENGINEERING',
    'AWS CLOUD OPERATIONS',
    'MACHINE LEARNING MODELS',
    'CYBER SECURITY GATEWAYS',
    'CREATIVE WEB EXPERIENCES',
  ];

  return (
    <div className="w-full overflow-hidden bg-white/[0.02] border-y border-white/5 py-4 md:py-6 relative z-10 select-none">
      <div className="flex whitespace-nowrap animate-marquee w-[200%] gap-12 md:gap-16">
        {/* Render twice for continuous loop */}
        {[...items, ...items, ...items].map((item, idx) => (
          <span
            key={idx}
            className="font-heading text-[10px] md:text-xs font-black uppercase tracking-[0.25em] text-gray-500 hover:text-indigo-400 transition-colors flex items-center gap-6"
          >
            <span>{item}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500/40 inline-block" />
          </span>
        ))}
      </div>
    </div>
  );
}

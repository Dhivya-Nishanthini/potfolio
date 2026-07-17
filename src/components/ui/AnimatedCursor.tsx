import { useEffect, useState } from 'react';

interface Glitter {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number;
}

export function AnimatedCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [trail, setTrail] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [hidden, setHidden] = useState(true);
  const [glitters, setGlitters] = useState<Glitter[]>([]);

  useEffect(() => {
    // Disable on touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const onMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      setPosition({ x: clientX, y: clientY });
      setHidden(false);

      // Spawn glitter sparkle occasionally on movement
      if (Math.random() < 0.45) {
        const colors = ['#818cf8', '#c084fc', '#f472b6', '#38bdf8', '#fbbf24'];
        const newGlitter: Glitter = {
          id: Math.random() + Date.now(),
          x: clientX,
          y: clientY,
          vx: (Math.random() - 0.5) * 1.5,
          vy: (Math.random() - 0.5) * 1.5 - 0.2, // slight upward drift
          size: Math.random() * 4 + 2, // 2px to 6px sparkles
          color: colors[Math.floor(Math.random() * colors.length)],
          life: 1.0,
        };
        setGlitters((prev) => [...prev.slice(-30), newGlitter]); // cap active items to 30 for performance
      }
    };

    const onMouseLeave = () => setHidden(true);
    const onMouseEnter = () => setHidden(false);

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
    };
  }, []);

  // Frame update loop for trail positioning and glitter decay
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let id: number;
    const updateLoop = () => {
      // 1. Update trail cursor ring position
      setTrail((prev) => {
        const dx = position.x - prev.x;
        const dy = position.y - prev.y;
        return {
          x: prev.x + dx * 0.15,
          y: prev.y + dy * 0.15,
        };
      });

      // 2. Update glitter locations and decay life
      setGlitters((prev) =>
        prev
          .map((g) => ({
            ...g,
            x: g.x + g.vx,
            y: g.y + g.vy,
            vy: g.vy + 0.03, // gravity pull
            life: g.life - 0.03,
          }))
          .filter((g) => g.life > 0)
      );

      id = requestAnimationFrame(updateLoop);
    };

    id = requestAnimationFrame(updateLoop);
    return () => cancelAnimationFrame(id);
  }, [position]);

  useEffect(() => {
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.classList.contains('clickable')
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mouseover', handleMouseOver);
    return () => window.removeEventListener('mouseover', handleMouseOver);
  }, []);

  if (hidden) return null;

  return (
    <>
      {/* Glitter trail sparkles */}
      {glitters.map((g) => (
        <div
          key={g.id}
          className="fixed pointer-events-none z-50 transform -translate-x-1/2 -translate-y-1/2"
          style={{
            left: `${g.x}px`,
            top: `${g.y}px`,
            width: `${g.size * 2}px`, // slightly larger for visibility as stars
            height: `${g.size * 2}px`,
            backgroundColor: g.color,
            opacity: g.life,
            clipPath: 'polygon(50% 0%, 61% 39%, 100% 50%, 61% 61%, 50% 100%, 39% 61%, 0% 50%, 39% 39%)',
            filter: `drop-shadow(0 0 ${g.size}px ${g.color})`,
          }}
        />
      ))}

      {/* Outer Cursor Ring */}
      <div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-indigo-500 pointer-events-none z-50 transform -translate-x-1/2 -translate-y-1/2 transition-transform duration-200 ease-out"
        style={{
          left: `${trail.x}px`,
          top: `${trail.y}px`,
          transform: `translate(-50%, -50%) scale(${isHovered ? 1.5 : 1})`,
          backgroundColor: isHovered ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
        }}
      />
      {/* Inner Cursor Dot */}
      <div
        className="fixed top-0 left-0 w-2 h-2 bg-indigo-400 rounded-full pointer-events-none z-50 transform -translate-x-1/2 -translate-y-1/2"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
        }}
      />
    </>
  );
}

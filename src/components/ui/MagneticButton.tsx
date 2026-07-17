import { useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { motion } from 'framer-motion';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  download?: boolean;
  type?: 'button' | 'submit' | 'reset';
}

export function MagneticButton({
  children,
  className = '',
  onClick,
  href,
  download = false,
  type = 'button',
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    
    // Find centers
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    
    // Distances
    const deltaX = clientX - centerX;
    const deltaY = clientY - centerY;
    
    // Restrict movement range
    setPosition({ x: deltaX * 0.35, y: deltaY * 0.35 });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const content = (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
      className={`relative inline-block ${className}`}
    >
      {children}
    </motion.div>
  );

  if (href) {
    if (download) {
      return (
        <a href={href} download className="focus-ring rounded-lg" target="_blank" rel="noopener noreferrer">
          {content}
        </a>
      );
    }
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="focus-ring rounded-lg">
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className="focus-ring rounded-lg focus:outline-none">
      {content}
    </button>
  );
}

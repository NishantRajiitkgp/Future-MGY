import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

export default function SpotlightGrid() {
  const divRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!divRef.current) return;
      
      // Since it's fixed, we can use client coordinates directly
      setPosition({ x: e.clientX, y: e.clientY });
      setOpacity(1);
    };

    const handleMouseLeave = () => {
      setOpacity(0);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.body.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.body.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div
      ref={divRef}
      className="absolute inset-0 z-0 overflow-hidden pointer-events-none"
    >
      {/* Base Grid (Dim) */}
      <div 
        className="absolute inset-0 bg-grid opacity-[0.1]" 
        style={{ maskImage: 'linear-gradient(to bottom, black 40%, transparent 100%)' }}
      />

      {/* Aesthetic Wave Scan */}
      <motion.div
        className="absolute inset-0 bg-grid opacity-30"
        animate={{
          maskPosition: ["0% -100%", "0% 200%"],
          WebkitMaskPosition: ["0% -100%", "0% 200%"]
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "linear",
          repeatDelay: 1
        }}
        style={{
          maskImage: 'linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)',
          maskSize: '100% 50%',
          WebkitMaskSize: '100% 50%',
          maskRepeat: 'no-repeat',
          WebkitMaskRepeat: 'no-repeat',
          backgroundImage: `
            linear-gradient(to right, rgba(255, 79, 0, 0.4) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 79, 0, 0.4) 1px, transparent 1px)
          `
        }}
      />

      {/* Spotlight Grid (Bright - Mouse Interaction) */}
      <div
        className="absolute inset-0 bg-grid transition-opacity duration-300"
        style={{
          opacity,
          maskImage: `radial-gradient(350px circle at ${position.x}px ${position.y}px, black, transparent)`,
          WebkitMaskImage: `radial-gradient(350px circle at ${position.x}px ${position.y}px, black, transparent)`,
          backgroundImage: `
            linear-gradient(to right, rgba(255, 79, 0, 0.3) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 79, 0, 0.3) 1px, transparent 1px)
          `
        }}
      />
      
      {/* Spotlight Glow */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: opacity * 0.4,
          background: `radial-gradient(350px circle at ${position.x}px ${position.y}px, rgba(255, 79, 0, 0.06), transparent 40%)`,
        }}
      />
    </div>
  );
}

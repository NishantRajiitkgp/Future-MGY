import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'BUTTON' || target.tagName === 'A' || target.closest('button') || target.closest('a') || target.classList.contains('cursor-pointer')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <>
      {/* Center Dot */}
      <motion.div
        className="fixed top-0 left-0 w-1 h-1 bg-[#FF4F00] pointer-events-none z-[100]"
        animate={{
          x: mousePosition.x,
          y: mousePosition.y,
        }}
        transition={{ duration: 0 }}
      />
      
      {/* Crosshair Lines */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-[1px] bg-[#FF4F00] pointer-events-none z-[100]"
        animate={{
          x: mousePosition.x - 16,
          y: mousePosition.y,
          opacity: isHovering ? 1 : 0.5,
          scaleX: isHovering ? 1.5 : 1
        }}
        transition={{ duration: 0.1 }}
      />
      <motion.div
        className="fixed top-0 left-0 w-[1px] h-8 bg-[#FF4F00] pointer-events-none z-[100]"
        animate={{
          x: mousePosition.x,
          y: mousePosition.y - 16,
          opacity: isHovering ? 1 : 0.5,
          scaleY: isHovering ? 1.5 : 1
        }}
        transition={{ duration: 0.1 }}
      />
    </>
  );
}

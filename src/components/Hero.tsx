import { motion, useMotionTemplate, useMotionValue } from 'motion/react';
import { ArrowRight, Terminal, Sparkles } from 'lucide-react';
import HeroDashboard from './HeroDashboard';
import DecryptedText from './DecryptedText';
import React, { MouseEvent } from 'react';

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center z-10 pt-20 border-b border-[#262626] overflow-hidden">
      
      {/* Radial Gradient for depth (static center) */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,79,0,0.05)_0%,transparent_60%)] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col items-center text-center px-4">
        
        {/* Badge */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.05 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#333] bg-[#0A0A0A]/80 backdrop-blur-sm mb-10 cursor-pointer group hover:border-[#FF4F00]/50 transition-colors"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF4F00] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF4F00]"></span>
          </span>
          <span className="font-mono text-xs text-[#888] group-hover:text-[#EDEDED] transition-colors uppercase tracking-wider">
            System v2.0.26 <span className="text-[#FF4F00]">::</span> Live
          </span>
        </motion.div>

        {/* Massive Headline */}
        <div className="mb-8 relative">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: "circOut" }}
            className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-[0.85] text-white flex flex-col items-center"
          >
            <DecryptedText text="DECODE" animateOnHover className="hover:text-[#FF4F00] transition-colors duration-300 cursor-default" />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-[#444] relative z-10">
              YOUR FATE
            </span>
          </motion.h1>
          
          {/* Decorative Elements behind text */}
          <div className="absolute -top-10 -left-10 w-20 h-20 border-t border-l border-[#FF4F00]/20 rounded-tl-3xl pointer-events-none" />
          <div className="absolute -bottom-4 -right-10 w-20 h-20 border-b border-r border-[#FF4F00]/20 rounded-br-3xl pointer-events-none" />
        </div>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="font-mono text-[#888] text-sm md:text-base max-w-xl mb-12 leading-relaxed"
        >
          High-precision astrological data infrastructure. <br/>
          <span className="text-[#EDEDED]">Real-time planetary tracking</span> combined with deep psyche analysis.
        </motion.p>

        {/* CTAs */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col md:flex-row gap-6 w-full md:w-auto items-center"
        >
          <MagneticButton>
            <button className="group relative px-8 py-4 bg-[#FF4F00] text-black font-bold text-sm uppercase tracking-wide overflow-hidden hover:bg-[#FF6622] transition-all w-full md:w-auto min-w-[200px] clip-path-slant">
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <span className="relative z-10 flex items-center justify-center gap-2">
                Start Analysis <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          </MagneticButton>
          
          <MagneticButton>
            <button className="group px-8 py-4 bg-transparent border border-[#333] text-[#EDEDED] font-mono text-sm uppercase tracking-wide hover:border-[#FF4F00] hover:text-[#FF4F00] transition-all w-full md:w-auto min-w-[200px] flex items-center justify-center gap-2 backdrop-blur-sm hover:bg-[#FF4F00]/5">
              <Terminal className="w-4 h-4" />
              <span>Documentation</span>
            </button>
          </MagneticButton>
        </motion.div>

        {/* Dynamic Dashboard Preview */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-24 w-full flex justify-center perspective-1000"
        >
          <motion.div
            whileHover={{ rotateX: 2, scale: 1.01 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="w-full flex justify-center"
          >
            <HeroDashboard />
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}

function MagneticButton({ children }: { children: React.ReactNode }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    mouseX.set(x * 0.2); // Adjust strength
    mouseY.set(y * 0.2);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: mouseX, y: mouseY }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
    >
      {children}
    </motion.div>
  );
}

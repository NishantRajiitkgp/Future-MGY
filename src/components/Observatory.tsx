import { motion } from 'motion/react';
import { useEffect, useRef } from 'react';
import MatchCards from './MatchCards';

interface ObservatoryProps {
  theme: 'light' | 'dark';
}

export default function Observatory({ theme }: ObservatoryProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let nodes: { x: number; y: number; vx: number; vy: number; radius: number }[] = [];
    const connectionDistance = 150;
    let animationFrameId: number;

    const resize = () => {
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.clientWidth;
        canvas.height = parent.clientHeight;
      }
      initNodes();
    };

    const initNodes = () => {
      nodes = [];
      const count = 40;
      for (let i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.8,
          vy: (Math.random() - 0.5) * 0.8,
          radius: Math.random() * 2
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Tech-green/orange color scheme
      const color = 'rgba(255, 79, 0, 0.5)';
      ctx.fillStyle = '#FF4F00';
      ctx.strokeStyle = color;

      nodes.forEach(node => {
        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
        if (node.y < 0 || node.y > canvas.height) node.vy *= -1;

        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw connections
      nodes.forEach((nodeA, i) => {
        nodes.slice(i + 1).forEach(nodeB => {
          const dx = nodeA.x - nodeB.x;
          const dy = nodeA.y - nodeB.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionDistance) {
            ctx.beginPath();
            ctx.moveTo(nodeA.x, nodeA.y);
            ctx.lineTo(nodeB.x, nodeB.y);
            ctx.globalAlpha = 1 - dist / connectionDistance;
            ctx.lineWidth = 0.5;
            ctx.stroke();
            ctx.globalAlpha = 1;
          }
        });
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resize);
    resize();
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme]);

  return (
    <section className="py-32 px-4 md:px-8 max-w-7xl mx-auto z-10 relative">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left: Text Content */}
        <div>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">THE OBSERVATORY</h2>
          <p className="text-[#888] text-lg font-mono mb-8">
            Synastry Matching Engine v3.0. <br/>
            Swipe through profiles matched by planetary alignment, not just location.
          </p>
          
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 border border-[#262626] bg-[#0A0A0A] rounded-lg">
              <div className="w-10 h-10 rounded-full bg-[#FF4F00]/10 flex items-center justify-center text-[#FF4F00] font-bold">1</div>
              <div>
                <h4 className="font-bold text-[#EDEDED]">Natal Chart Scan</h4>
                <p className="text-xs text-[#666] font-mono">Deep analysis of sun, moon, and rising signs.</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 border border-[#262626] bg-[#0A0A0A] rounded-lg">
              <div className="w-10 h-10 rounded-full bg-[#FF4F00]/10 flex items-center justify-center text-[#FF4F00] font-bold">2</div>
              <div>
                <h4 className="font-bold text-[#EDEDED]">Synastry Overlay</h4>
                <p className="text-xs text-[#666] font-mono">Real-time compatibility scoring.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Interactive Card Stack */}
        <div className="relative h-[600px] w-full flex items-center justify-center">
          {/* Canvas Background for this section */}
          <div className="absolute inset-0 border border-[#262626] bg-[#050505] rounded-3xl overflow-hidden">
             <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-30 pointer-events-none" />
             <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
          </div>
          
          {/* Cards */}
          <div className="relative z-10 w-full">
            <MatchCards />
          </div>
        </div>

      </div>
    </section>
  );
}

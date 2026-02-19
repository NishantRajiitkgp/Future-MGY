import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Activity, Heart, Briefcase, Zap } from 'lucide-react';

const categories = [
  { id: 'love', label: 'LOVE_ARC', icon: Heart, color: '#FF4F00' },
  { id: 'career', label: 'CAREER_PATH', icon: Briefcase, color: '#00F0FF' },
  { id: 'health', label: 'VITALS_MONITOR', icon: Activity, color: '#27C93F' },
  { id: 'relations', label: 'SOCIAL_NEXUS', icon: Zap, color: '#BC13FE' },
];

const mockData = {
  love: [65, 59, 80, 81, 56, 55, 40, 70, 85, 90, 75, 60],
  career: [28, 48, 40, 19, 86, 27, 90, 60, 50, 70, 80, 95],
  health: [90, 85, 80, 85, 90, 95, 85, 80, 75, 80, 85, 90],
  relations: [40, 50, 60, 70, 60, 50, 40, 30, 40, 50, 60, 70],
};

const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

export default function ForecastTimeline() {
  const [activeTab, setActiveTab] = useState('love');
  const [hoveredMonth, setHoveredMonth] = useState<number | null>(null);

  const currentData = mockData[activeTab as keyof typeof mockData];
  const activeColor = categories.find(c => c.id === activeTab)?.color || '#FF4F00';

  return (
    <section className="py-32 px-4 md:px-8 max-w-7xl mx-auto border-b border-[#262626] relative overflow-hidden">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Activity className="w-5 h-5 text-[#FF4F00]" />
            <span className="font-mono text-[#FF4F00] text-xs tracking-widest uppercase">Predictive Analytics</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">12-MONTH PROJECTION</h2>
          <p className="font-mono text-[#888] max-w-md text-sm">
            Quantum-computed probability waves for key life sectors over the next solar cycle.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`
                flex items-center gap-2 px-4 py-2 border font-mono text-xs uppercase tracking-wider transition-all
                ${activeTab === cat.id 
                  ? `border-[${cat.color}] bg-[${cat.color}]/10 text-[${cat.color}]` 
                  : 'border-[#262626] text-[#666] hover:border-[#444] hover:text-[#888]'}
              `}
              style={{ 
                borderColor: activeTab === cat.id ? cat.color : undefined,
                color: activeTab === cat.id ? cat.color : undefined
              }}
            >
              <cat.icon className="w-3 h-3" />
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Chart Container */}
      <div className="relative h-[400px] w-full bg-[#0A0A0A] border border-[#262626] rounded-lg p-8 flex items-end gap-2 md:gap-4">
        {/* Grid Lines */}
        <div className="absolute inset-0 bg-grid-small opacity-20 pointer-events-none" />
        
        {/* Y-Axis Labels */}
        <div className="absolute left-4 top-4 bottom-8 flex flex-col justify-between text-[#444] font-mono text-[10px] pointer-events-none">
          <span>100%</span>
          <span>50%</span>
          <span>0%</span>
        </div>

        {/* Bars */}
        {currentData.map((value, index) => (
          <div 
            key={index} 
            className="relative flex-1 h-full flex items-end group"
            onMouseEnter={() => setHoveredMonth(index)}
            onMouseLeave={() => setHoveredMonth(null)}
          >
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: `${value}%` }}
              transition={{ type: "spring", stiffness: 100, damping: 20, delay: index * 0.05 }}
              className="w-full relative min-w-[10px] bg-[#222] group-hover:bg-[#333] transition-colors"
            >
              {/* Colored Top Bar */}
              <div 
                className="absolute top-0 left-0 w-full h-1" 
                style={{ backgroundColor: activeColor, boxShadow: `0 0 10px ${activeColor}` }} 
              />
              
              {/* Fill Gradient */}
              <div 
                className="absolute inset-0 opacity-20"
                style={{ background: `linear-gradient(to top, ${activeColor}, transparent)` }}
              />
            </motion.div>

            {/* X-Axis Label */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 font-mono text-[10px] text-[#666]">
              {months[index]}
            </div>

            {/* Tooltip */}
            <AnimatePresence>
              {hoveredMonth === index && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-[#111] border border-[#333] px-3 py-2 rounded z-20 whitespace-nowrap"
                >
                  <div className="font-mono text-xs text-[#EDEDED]">
                    {months[index]}: <span style={{ color: activeColor }}>{value}%</span>
                  </div>
                  <div className="text-[10px] text-[#666] mt-1">
                    {value > 75 ? 'OPTIMAL' : value > 40 ? 'STABLE' : 'CRITICAL'}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}

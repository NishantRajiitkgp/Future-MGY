import { motion } from 'motion/react';
import { 
  Activity, 
  Brain, 
  Heart, 
  Zap, 
  Moon, 
  RotateCcw, 
  Eye, 
  Ghost, 
  TrendingUp, 
  Shield, 
  Unlock, 
  Magnet, 
  Infinity, 
  Layers, 
  Calendar, 
  Clock, 
  Sun, 
  Cloud 
} from 'lucide-react';

const metrics = [
  {
    category: "Morning Calibration",
    items: [
      { label: "Emotional Resonance", value: "87%", icon: Heart, color: "#FF4F00" },
      { label: "Cognitive Clarity", value: "94%", icon: Brain, color: "#00F0FF" },
      { label: "Stress Barometer", value: "12%", icon: Activity, color: "#27C93F" },
    ]
  },
  {
    category: "Life Domains",
    items: [
      { label: "Self", value: "High", icon: Sun, color: "#FFD700" },
      { label: "Work", value: "Focus", icon: Zap, color: "#FF4F00" },
      { label: "Love", value: "Open", icon: Heart, color: "#BC13FE" },
      { label: "Social", value: "Active", icon: Users, color: "#00F0FF" },
    ]
  },
  {
    category: "Cosmic Conditions",
    items: [
      { label: "Void of Course Moon", value: "Active", icon: Moon, color: "#EDEDED" },
      { label: "Retrograde Status", value: "Mercury", icon: RotateCcw, color: "#FF4F00" },
    ]
  },
  {
    category: "Psyche Scan",
    items: [
      { label: "Intuition Signal", value: "Strong", icon: Eye, color: "#BC13FE" },
      { label: "Shadow Activation", value: "Low", icon: Ghost, color: "#666" },
      { label: "Growth Edge", value: "Expanding", icon: TrendingUp, color: "#27C93F" },
    ]
  },
  {
    category: "Relational Dynamics",
    items: [
      { label: "Attachment Star", value: "Secure", icon: Shield, color: "#00F0FF" },
      { label: "Vulnerability Windows", value: "2PM-4PM", icon: Unlock, color: "#FF4F00" },
      { label: "Attraction Signature", value: "Magnetic", icon: Magnet, color: "#BC13FE" },
    ]
  },
  {
    category: "Karmic & Integration",
    items: [
      { label: "Karmic Echo Tracks", value: "Clearing", icon: Infinity, color: "#EDEDED" },
      { label: "Integration Score", value: "92/100", icon: Layers, color: "#27C93F" },
    ]
  },
  {
    category: "Temporal Fields",
    items: [
      { label: "Weekly Rhythm", value: "Peak", icon: Calendar, color: "#FFD700" },
      { label: "Full Day Field", value: "Stable", icon: Clock, color: "#00F0FF" },
      { label: "Evening Window", value: "Rest", icon: Cloud, color: "#BC13FE" },
    ]
  }
];

import { Users } from 'lucide-react';

export default function DashboardPreview() {
  return (
    <section className="py-32 px-4 md:px-8 max-w-7xl mx-auto z-10 relative border-b border-[#262626]">
      <div className="mb-16 text-center">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">LIVE METRICS DASHBOARD</h2>
        <p className="font-mono text-[#888] max-w-2xl mx-auto">
          Real-time bio-cosmic feedback loop. Monitor your spiritual and emotional vitals with precision.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {metrics.map((section, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="bg-[#0A0A0A] border border-[#262626] rounded-xl p-6 hover:border-[#FF4F00] transition-colors group"
          >
            <h3 className="font-mono text-xs text-[#666] uppercase tracking-widest mb-6 border-b border-[#262626] pb-2 group-hover:text-[#FF4F00] transition-colors">
              {section.category}
            </h3>
            
            <div className="space-y-4">
              {section.items.map((item, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-1.5 rounded bg-[#111] border border-[#333]">
                      <item.icon className="w-4 h-4" style={{ color: item.color }} />
                    </div>
                    <span className="text-sm text-[#EDEDED]">{item.label}</span>
                  </div>
                  <span className="font-mono text-xs" style={{ color: item.color }}>
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
            
            {/* Decorative corner */}
            <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-[#333] group-hover:border-[#FF4F00] transition-colors" />
          </motion.div>
        ))}

        {/* Active Transits Card (Featured) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="md:col-span-2 lg:col-span-2 bg-[#111] border border-[#333] rounded-xl p-6 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-grid-small opacity-20 pointer-events-none" />
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-6">
              <h3 className="font-mono text-xs text-[#FF4F00] uppercase tracking-widest">Today's Active Transits</h3>
              <div className="flex gap-1">
                <span className="w-2 h-2 rounded-full bg-[#FF4F00] animate-pulse" />
                <span className="font-mono text-[10px] text-[#666]">LIVE</span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-[#0A0A0A] border border-[#262626] rounded-lg">
                <div className="text-xs text-[#666] mb-1">Transit 01</div>
                <div className="font-bold text-[#EDEDED]">Sun Trine Jupiter</div>
                <div className="text-xs text-[#27C93F] mt-2">Optimism +15%</div>
              </div>
              <div className="p-4 bg-[#0A0A0A] border border-[#262626] rounded-lg">
                <div className="text-xs text-[#666] mb-1">Transit 02</div>
                <div className="font-bold text-[#EDEDED]">Moon Square Saturn</div>
                <div className="text-xs text-[#FF4F00] mt-2">Emotional Load +20%</div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-[#262626]">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-[#EDEDED]">Session Architecture</span>
                <span className="font-mono text-xs text-[#666]">Building...</span>
              </div>
              <div className="w-full h-1 bg-[#222] rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: '70%' }}
                  transition={{ duration: 1.5, ease: "circOut" }}
                  className="h-full bg-[#FF4F00]"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

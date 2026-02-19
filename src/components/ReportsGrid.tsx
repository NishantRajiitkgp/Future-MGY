import { motion } from 'motion/react';
import { 
  Star, 
  Calendar, 
  Clock, 
  Brain, 
  Briefcase, 
  Coins, 
  Heart, 
  Users, 
  Sparkles,
  BookOpen,
  ArrowUpRight
} from 'lucide-react';

const reports = [
  { title: "Daily Forecast", icon: Calendar, desc: "Real-time planetary transits.", colSpan: "md:col-span-2" },
  { title: "Yearly Arc", icon: Clock, desc: "12-month predictive model.", colSpan: "md:col-span-1" },
  { title: "Midlife Transit", icon: Star, desc: "Saturn return analysis.", colSpan: "md:col-span-1" },
  { title: "Psyche Map", icon: Brain, desc: "Subconscious drivers.", colSpan: "md:col-span-1" },
  { title: "Career Path", icon: Briefcase, desc: "Vocational alignment.", colSpan: "md:col-span-1" },
  { title: "Wealth Flow", icon: Coins, desc: "Financial timing.", colSpan: "md:col-span-2" },
  { title: "Synastry", icon: Users, desc: "Compatibility engine.", colSpan: "md:col-span-1" },
  { title: "The Partner", icon: Heart, desc: "Ideal match profile.", colSpan: "md:col-span-1" },
  { title: "Eros", icon: Sparkles, desc: "Intimacy & desire.", colSpan: "md:col-span-1" },
  { title: "Liz Greene", icon: BookOpen, desc: "Classic archetype report.", colSpan: "md:col-span-1" },
];

export default function ReportsGrid() {
  return (
    <section className="py-32 px-4 md:px-8 max-w-7xl mx-auto z-10 relative border-b border-[#262626]">
      <div className="mb-16 flex flex-col md:flex-row justify-between items-end gap-8">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">SYSTEM MODULES</h2>
          <p className="font-mono text-[#888] max-w-md">
            Execute deep-scan analysis on your natal chart using our proprietary interpretive algorithms.
          </p>
        </div>
        <div className="font-mono text-xs text-[#FF4F00] border border-[#FF4F00] px-3 py-1 rounded-full">
          AVAILABLE REPORTS: {reports.length}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {reports.map((report, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            className={`
              group relative p-6 bg-[#0A0A0A] border border-[#262626] hover:border-[#FF4F00] 
              transition-colors duration-300 flex flex-col justify-between min-h-[200px]
              ${report.colSpan}
            `}
          >
            <div className="flex justify-between items-start">
              <div className="p-2 bg-[#111] border border-[#262626] rounded-md group-hover:bg-[#FF4F00] group-hover:text-black transition-colors">
                <report.icon className="w-5 h-5" />
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#444] group-hover:text-[#FF4F00] transition-colors" />
            </div>
            
            <div>
              <h3 className="text-xl font-bold mb-1 group-hover:text-[#FF4F00] transition-colors">
                {report.title}
              </h3>
              <p className="font-mono text-xs text-[#666]">
                {report.desc}
              </p>
            </div>

            {/* Grid overlay on hover */}
            <div className="absolute inset-0 bg-grid-small opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-300" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

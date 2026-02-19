import { useState, useEffect } from 'react';
import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sun,
  Moon,
  Activity,
  Brain,
  Heart,
  Zap,
  Clock,
  Calendar,
  Shield,
  Eye,
  Ghost,
  Layers,
  TrendingUp,
  AlertCircle,
  Users,
  Sparkles,
  Orbit,
  ArrowUpRight,
  Maximize2
} from 'lucide-react';

type TimeOfDay = 'morning' | 'midday' | 'evening';

const tabs: { id: TimeOfDay; label: string; icon: any }[] = [
  { id: 'morning', label: 'MORNING BRIEFING', icon: Sun },
  { id: 'midday', label: 'MIDDAY RECALIBRATION', icon: Sun },
  { id: 'evening', label: 'EVENING REFLECTION', icon: Moon },
];

export default function HeroDashboard() {
  const [activeTab, setActiveTab] = useState<TimeOfDay>('morning');
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-cycle tabs for demo purposes if user doesn't interact
  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const timer = setInterval(() => {
      setActiveTab(prev => {
        if (prev === 'morning') return 'midday';
        if (prev === 'midday') return 'evening';
        return 'morning';
      });
    }, 12000); // Slower cycle to let user read
    return () => clearInterval(timer);
  }, [isAutoPlaying]);

  const handleTabClick = (tabId: TimeOfDay) => {
    setActiveTab(tabId);
    setIsAutoPlaying(false);
  };

  return (
    <div className="w-full max-w-6xl mt-16 bg-[#030303] border border-[#262626] rounded-2xl overflow-hidden shadow-2xl relative flex flex-col min-h-[600px]">
      {/* Top Bar / Tabs */}
      <div className="flex border-b border-[#262626] bg-[#0A0A0A]/50 backdrop-blur-md sticky top-0 z-20">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleTabClick(tab.id)}
            className={`
              flex-1 flex items-center justify-center gap-3 py-5 text-xs md:text-sm font-mono uppercase tracking-widest transition-all relative group
              ${activeTab === tab.id ? 'text-[#EDEDED] bg-[#111]' : 'text-[#444] hover:text-[#888] hover:bg-[#0E0E0E]'}
            `}
          >
            <tab.icon className={`w-4 h-4 transition-colors ${activeTab === tab.id ? 'text-[#FF4F00]' : 'group-hover:text-[#666]'}`} />
            {tab.label}
            {activeTab === tab.id && (
              <motion.div 
                layoutId="activeTab"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#FF4F00] shadow-[0_0_10px_#FF4F00]" 
              />
            )}
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="flex-1 p-6 md:p-8 relative bg-[radial-gradient(circle_at_top_right,rgba(255,79,0,0.03),transparent_40%)]">
        <div className="absolute inset-0 bg-grid-small opacity-[0.03] pointer-events-none" />
        
        <AnimatePresence mode="wait">
          {activeTab === 'morning' && <MorningView key="morning" />}
          {activeTab === 'midday' && <MiddayView key="midday" />}
          {activeTab === 'evening' && <EveningView key="evening" />}
        </AnimatePresence>
      </div>

      {/* Footer Status Bar */}
      <div className="bg-[#050505] border-t border-[#262626] px-6 py-3 flex justify-between items-center font-mono text-[10px] text-[#444]">
        <div className="flex gap-6">
          <span className="flex items-center gap-2"><div className="w-1 h-1 bg-[#27C93F] rounded-full"/> SYNC: ACTIVE</span>
          <span className="flex items-center gap-2"><div className="w-1 h-1 bg-[#FF4F00] rounded-full"/> LATENCY: 12ms</span>
          <span className="hidden md:inline">SESSION_ID: 8X-2991</span>
        </div>
        <div className="flex gap-2 items-center text-[#666]">
          <Activity className="w-3 h-3" />
          <span>LIVE BIOMETRIC FEED</span>
        </div>
      </div>
    </div>
  );
}

// --- Views ---

function MorningView() {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.4, ease: "circOut" }}
      className="grid grid-cols-1 md:grid-cols-12 gap-6 h-full"
    >
      {/* Col 1: Calibration (Wide) */}
      <div className="md:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <DashboardCard title="CALIBRATION SNAPSHOT" icon={Activity} className="md:col-span-2">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <CircularMetric label="Emotional Resonance" value={87} color="#FF4F00" icon={Heart} />
            <CircularMetric label="Cognitive Clarity" value={94} color="#00F0FF" icon={Brain} />
            <CircularMetric label="Stress Barometer" value={12} color="#27C93F" icon={Zap} inverse />
          </div>
          <div className="mt-6 p-4 bg-[#111] border border-[#262626] rounded-lg flex items-start gap-4">
            <div className="p-2 bg-[#FF4F00]/10 rounded text-[#FF4F00]"><Sparkles className="w-4 h-4" /></div>
            <div>
              <div className="text-xs font-mono text-[#666] uppercase mb-1">System Insight</div>
              <p className="text-sm text-[#EDEDED] leading-relaxed">
                High cognitive function detected. Emotional field is stable. Optimal window for strategic planning initiated between 09:00 and 11:30.
              </p>
            </div>
          </div>
        </DashboardCard>

        <DashboardCard title="TEMPORAL FIELD" icon={Clock} className="md:col-span-2">
           <div className="h-[200px] w-full flex items-end justify-between gap-1 relative">
              <div className="absolute inset-0 flex flex-col justify-between text-[9px] text-[#333] font-mono pointer-events-none z-0">
                <span>100%</span>
                <span>50%</span>
                <span>0%</span>
              </div>
              {[30, 45, 60, 80, 90, 70, 50, 40, 60, 75, 85, 60, 50, 40, 30, 20].map((h, i) => (
                <motion.div 
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ delay: i * 0.03, duration: 0.5 }}
                  className="flex-1 bg-[#222] hover:bg-[#FF4F00] transition-colors rounded-t-sm relative group z-10"
                >
                   <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-[#FF4F00] text-black text-[9px] font-bold px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                     {8 + i}:00
                   </div>
                </motion.div>
              ))}
           </div>
        </DashboardCard>
      </div>

      {/* Col 2: Forces (Narrow) */}
      <div className="md:col-span-4 space-y-6">
        <DashboardCard title="ACTIVE TRANSITS" icon={Orbit} className="h-full">
          <div className="space-y-4">
            {[
              { name: 'Sun Trine Jupiter', impact: 'High', type: 'Benefic' },
              { name: 'Moon Sextile Venus', impact: 'Med', type: 'Benefic' },
              { name: 'Mars Conjunct Pluto', impact: 'Crit', type: 'Malefic' }
            ].map((transit, i) => (
              <div key={i} className="group relative p-4 bg-[#0F0F0F] border border-[#262626] rounded-lg hover:border-[#FF4F00] transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-sm font-medium text-[#EDEDED]">{transit.name}</span>
                  <ArrowUpRight className="w-3 h-3 text-[#444] group-hover:text-[#FF4F00] transition-colors" />
                </div>
                <div className="flex gap-2">
                  <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${transit.impact === 'Crit' ? 'bg-red-500/20 text-red-500' : 'bg-[#262626] text-[#888]'}`}>
                    IMPACT: {transit.impact}
                  </span>
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#262626] text-[#888]">
                    {transit.type}
                  </span>
                </div>
              </div>
            ))}
            <button className="w-full py-3 mt-2 border border-[#262626] text-[#666] text-xs font-mono uppercase hover:bg-[#111] hover:text-[#EDEDED] transition-colors rounded-lg">
              View All Transits
            </button>
          </div>
        </DashboardCard>
      </div>
    </motion.div>
  );
}

function MiddayView() {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.4, ease: "circOut" }}
      className="grid grid-cols-1 md:grid-cols-12 gap-6 h-full"
    >
      {/* Col 1: Timing & Conditions */}
      <div className="md:col-span-4 space-y-6">
        <DashboardCard title="RECALIBRATION TIMER" icon={Clock}>
          <div className="flex flex-col items-center justify-center py-8">
            <div className="relative w-48 h-48 flex items-center justify-center">
              {/* Outer Ring */}
              <svg className="absolute inset-0 w-full h-full rotate-[-90deg]">
                <circle cx="96" cy="96" r="88" fill="none" stroke="#111" strokeWidth="2" />
                <circle cx="96" cy="96" r="88" fill="none" stroke="#FF4F00" strokeWidth="2" strokeDasharray="552" strokeDashoffset="180" strokeLinecap="round" />
              </svg>
              {/* Inner Content */}
              <div className="text-center">
                <div className="text-4xl font-bold text-[#EDEDED] tracking-tighter">04:20</div>
                <div className="text-[10px] text-[#666] font-mono uppercase mt-1 tracking-widest">Until Evening</div>
              </div>
              {/* Ticks */}
              <div className="absolute inset-0 w-full h-full">
                 {[...Array(12)].map((_, i) => (
                   <div 
                    key={i} 
                    className="absolute w-1 h-2 bg-[#333] left-1/2 top-0 -translate-x-1/2 origin-bottom"
                    style={{ transform: `rotate(${i * 30}deg) translateY(6px)` }} // Simplified positioning
                   />
                 ))}
              </div>
            </div>
          </div>
        </DashboardCard>

        <DashboardCard title="CONDITIONS" icon={AlertCircle}>
          <div className="space-y-3">
            <ConditionRow label="Void of Course Moon" status="INACTIVE" safe />
            <ConditionRow label="Retrograde Status" status="MERCURY" warning />
            <ConditionRow label="Solar Flare Activity" status="MODERATE" />
          </div>
        </DashboardCard>
      </div>

      {/* Col 2: Life Domains (Grid) */}
      <div className="md:col-span-8">
        <DashboardCard title="LIFE DOMAINS STATUS" icon={Layers} className="h-full">
          <div className="grid grid-cols-2 gap-4 h-full">
            <DomainCardLarge label="SELF" status="High" value={92} color="#FFD700" icon={Sun} desc="Vitality peak. Good for initiation." />
            <DomainCardLarge label="WORK" status="Focus" value={88} color="#FF4F00" icon={Zap} desc="Deep work window open." />
            <DomainCardLarge label="LOVE" status="Open" value={74} color="#BC13FE" icon={Heart} desc="Receptive to connection." />
            <DomainCardLarge label="SOCIAL" status="Active" value={65} color="#00F0FF" icon={Users} desc="Networking potential moderate." />
          </div>
        </DashboardCard>
      </div>
    </motion.div>
  );
}

function EveningView() {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.4, ease: "circOut" }}
      className="grid grid-cols-1 md:grid-cols-12 gap-6 h-full"
    >
      {/* Col 1: Inner State */}
      <div className="md:col-span-4 space-y-6">
        <DashboardCard title="INNER STATE SCAN" icon={Eye} className="h-full">
          <div className="space-y-8 py-4">
            <LinearMetric label="Intuition Signal" value={88} color="#BC13FE" icon={Sparkles} />
            <LinearMetric label="Shadow Activation" value={24} color="#666" icon={Ghost} inverse />
            <LinearMetric label="Growth Edge" value={65} color="#27C93F" icon={TrendingUp} />
            
            <div className="pt-6 border-t border-[#262626]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-[#888] font-mono uppercase">Dream Potency</span>
                <span className="text-xs text-[#EDEDED]">High</span>
              </div>
              <div className="flex gap-1">
                {[...Array(10)].map((_, i) => (
                  <div key={i} className={`h-1 flex-1 rounded-full ${i < 8 ? 'bg-[#BC13FE]' : 'bg-[#222]'}`} />
                ))}
              </div>
            </div>
          </div>
        </DashboardCard>
      </div>

      {/* Col 2: Relational & Integration */}
      <div className="md:col-span-4 space-y-6">
        <DashboardCard title="RELATIONAL FIELD" icon={Users}>
          <div className="grid grid-cols-1 gap-3">
             <RelationalTag label="Attachment Star" value="SECURE" color="#00F0FF" />
             <RelationalTag label="Vulnerability" value="OPEN" color="#FF4F00" />
             <RelationalTag label="Attraction" value="MAGNETIC" color="#BC13FE" />
          </div>
        </DashboardCard>

        <DashboardCard title="INTEGRATION" icon={Shield} className="flex-1">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[10px] text-[#666] uppercase mb-1">Daily Score</div>
              <div className="text-5xl font-bold text-[#EDEDED] tracking-tighter">92</div>
            </div>
            <div className="text-right">
              <div className="text-[10px] text-[#666] uppercase mb-1">Karmic Tracks</div>
              <div className="text-xs text-[#27C93F] bg-[#27C93F]/10 px-2 py-1 rounded">CLEARING</div>
            </div>
          </div>
        </DashboardCard>
      </div>

      {/* Col 3: Future */}
      <div className="md:col-span-4">
        <DashboardCard title="FUTURE RHYTHM" icon={Calendar} className="h-full min-h-[320px]">
          <div className="h-full flex flex-col justify-end">
             {/* Bars */}
             <div className="flex items-end justify-between gap-3 h-[140px] mb-8 px-2">
                {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => {
                  const h = [30, 50, 40, 70, 90, 60, 50][i];
                  const isPeak = h > 80;
                  return (
                    <div key={i} className="flex-1 flex flex-col items-center gap-3 group cursor-pointer">
                      <div className="w-full bg-[#1A1A1A] rounded-sm relative overflow-hidden group-hover:bg-[#262626] transition-all duration-300" style={{ height: `${h}%` }}>
                         {/* Active/Peak indicator */}
                         {isPeak && <div className="absolute top-0 left-0 right-0 h-full bg-[#FF4F00]/10 border-t-2 border-[#FF4F00]" />}
                      </div>
                      <span className={`text-[10px] font-mono transition-colors ${isPeak ? 'text-[#EDEDED]' : 'text-[#444] group-hover:text-[#888]'}`}>{day}</span>
                    </div>
                  );
                })}
             </div>
             
             {/* Footer Box */}
             <div className="p-4 bg-[#0F0F0F] rounded-lg border border-[#262626] flex justify-between items-center">
                 <span className="text-xs text-[#666]">Next Peak</span>
                 <span className="text-sm text-[#EDEDED] font-medium">Friday, 14:00</span>
             </div>
          </div>
        </DashboardCard>
      </div>
    </motion.div>
  );
}

// --- Reusable Components ---

function DashboardCard({ title, icon: Icon, children, className = '' }: { title: string, icon: any, children: React.ReactNode, className?: string }) {
  return (
    <div className={`bg-[#080808] border border-[#262626] rounded-xl p-5 flex flex-col shadow-lg ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Icon className="w-4 h-4 text-[#FF4F00]" />
          <span className="text-[10px] font-mono text-[#666] uppercase tracking-widest">{title}</span>
        </div>
        <Maximize2 className="w-3 h-3 text-[#333] hover:text-[#666] cursor-pointer" />
      </div>
      <div className="flex-1">
        {children}
      </div>
    </div>
  );
}

function CircularMetric({ label, value, color, icon: Icon, inverse }: { label: string, value: number, color: string, icon: any, inverse?: boolean }) {
  const circumference = 2 * Math.PI * 32;
  const offset = circumference - (value / 100) * circumference;
  
  return (
    <div className="flex flex-col items-center justify-center text-center">
      <div className="relative w-24 h-24 mb-3">
        <svg className="w-full h-full rotate-[-90deg]">
          <circle cx="48" cy="48" r="32" fill="none" stroke="#1A1A1A" strokeWidth="6" />
          <motion.circle 
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            cx="48" cy="48" r="32" 
            fill="none" 
            stroke={color} 
            strokeWidth="6" 
            strokeDasharray={circumference} 
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <Icon className="w-5 h-5" style={{ color }} />
        </div>
      </div>
      <div className="text-2xl font-bold text-[#EDEDED] tracking-tight">{value}%</div>
      <div className="text-[10px] text-[#666] uppercase font-mono mt-1">{label}</div>
    </div>
  );
}

function LinearMetric({ label, value, color, icon: Icon, inverse }: { label: string, value: number, color: string, icon: any, inverse?: boolean }) {
  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center gap-2">
          <Icon className="w-4 h-4 text-[#666]" />
          <span className="text-xs text-[#EDEDED] font-medium">{label}</span>
        </div>
        <span className="text-xs font-mono" style={{ color }}>{value}%</span>
      </div>
      <div className="h-2 w-full bg-[#1A1A1A] rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1, delay: 0.2 }}
          className="h-full rounded-full relative"
          style={{ backgroundColor: color }}
        >
          <div className="absolute inset-0 bg-white/20" />
        </motion.div>
      </div>
    </div>
  );
}

function DomainCardLarge({ label, status, value, color, icon: Icon, desc }: any) {
  return (
    <div className="bg-[#0F0F0F] border border-[#262626] rounded-lg p-4 flex flex-col justify-between hover:border-[#444] transition-colors group">
      <div className="flex justify-between items-start">
        <div className="p-2 rounded bg-[#1A1A1A] group-hover:bg-[#222] transition-colors">
          <Icon className="w-5 h-5" style={{ color }} />
        </div>
        <span className="text-[10px] font-mono text-[#666] uppercase">{label}</span>
      </div>
      
      <div className="mt-4">
        <div className="text-lg font-bold text-[#EDEDED] mb-1">{status}</div>
        <div className="text-[10px] text-[#666] leading-tight">{desc}</div>
      </div>
      
      <div className="mt-3 h-1 w-full bg-[#1A1A1A] rounded-full overflow-hidden">
        <div className="h-full rounded-full" style={{ width: `${value}%`, backgroundColor: color }} />
      </div>
    </div>
  );
}

function ConditionRow({ label, status, safe, warning }: any) {
  return (
    <div className="flex items-center justify-between p-3 bg-[#111] border border-[#262626] rounded-lg">
      <span className="text-xs text-[#EDEDED]">{label}</span>
      <span className={`text-[10px] font-mono px-2 py-1 rounded border ${
        safe ? 'bg-[#27C93F]/10 border-[#27C93F]/20 text-[#27C93F]' : 
        warning ? 'bg-[#FF4F00]/10 border-[#FF4F00]/20 text-[#FF4F00]' : 
        'bg-[#262626] border-[#333] text-[#888]'
      }`}>
        {status}
      </span>
    </div>
  );
}

function RelationalTag({ label, value, color }: any) {
  return (
    <div className="flex items-center justify-between p-4 bg-[#111] border border-[#262626] rounded-lg group hover:border-[#444] transition-colors">
      <span className="text-xs text-[#888]">{label}</span>
      <span className="text-xs font-mono font-bold tracking-wider" style={{ color }}>{value}</span>
    </div>
  );
}

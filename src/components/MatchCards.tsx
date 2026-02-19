import { motion, useMotionValue, useTransform, useAnimation } from 'motion/react';
import { useState } from 'react';
import { X, Check, Scan, MapPin, Calendar } from 'lucide-react';

const profiles = [
  {
    id: 1,
    name: "ALEX_01",
    age: 26,
    sign: "Scorpio Sun",
    moon: "Gemini Moon",
    dist: "2.4km",
    match: 94,
    img: "https://picsum.photos/id/338/400/600"
  },
  {
    id: 2,
    name: "SARA_X",
    age: 24,
    sign: "Leo Sun",
    moon: "Aries Moon",
    dist: "5.1km",
    match: 88,
    img: "https://picsum.photos/id/64/400/600"
  },
  {
    id: 3,
    name: "KAI_ZEN",
    age: 28,
    sign: "Virgo Sun",
    moon: "Taurus Moon",
    dist: "1.2km",
    match: 98,
    img: "https://picsum.photos/id/177/400/600"
  }
];

export default function MatchCards() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-15, 15]);
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0, 1, 1, 1, 0]);
  const controls = useAnimation();

  const handleDragEnd = async (_: any, info: any) => {
    const offset = info.offset.x;
    const velocity = info.velocity.x;

    if (offset > 100 || velocity > 500) {
      await controls.start({ x: 500, opacity: 0 });
      nextCard();
    } else if (offset < -100 || velocity < -500) {
      await controls.start({ x: -500, opacity: 0 });
      nextCard();
    } else {
      controls.start({ x: 0 });
    }
  };

  const nextCard = () => {
    setCurrentIndex((prev) => (prev + 1) % profiles.length);
    x.set(0);
    controls.set({ x: 0, opacity: 1 });
  };

  const currentProfile = profiles[currentIndex];

  return (
    <div className="relative w-full max-w-sm mx-auto h-[500px] perspective-1000">
      {/* Background Cards Stack Effect */}
      <div className="absolute inset-0 bg-[#111] rounded-2xl border border-[#333] transform scale-90 translate-y-4 opacity-50 z-0" />
      <div className="absolute inset-0 bg-[#111] rounded-2xl border border-[#333] transform scale-95 translate-y-2 opacity-70 z-10" />

      {/* Active Card */}
      <motion.div
        style={{ x, rotate, opacity }}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        onDragEnd={handleDragEnd}
        animate={controls}
        className="absolute inset-0 bg-[#0A0A0A] rounded-2xl border border-[#262626] overflow-hidden z-20 shadow-2xl cursor-grab active:cursor-grabbing"
      >
        {/* Image Area */}
        <div className="relative h-[65%] w-full overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0A0A0A]" />
          <img 
            src={currentProfile.img} 
            alt="Profile" 
            className="w-full h-full object-cover opacity-80"
            referrerPolicy="no-referrer"
          />
          
          {/* Match Score Badge */}
          <div className="absolute top-4 right-4 bg-[#0A0A0A]/80 backdrop-blur border border-[#FF4F00] px-3 py-1 rounded-full">
            <span className="font-mono text-[#FF4F00] font-bold">{currentProfile.match}% MATCH</span>
          </div>
        </div>

        {/* Info Area */}
        <div className="p-6 space-y-4">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-2xl font-bold text-white">{currentProfile.name}, {currentProfile.age}</h3>
              <div className="flex items-center gap-2 text-[#888] font-mono text-xs mt-1">
                <MapPin className="w-3 h-3" /> {currentProfile.dist}
              </div>
            </div>
            <Scan className="w-6 h-6 text-[#FF4F00] animate-pulse" />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="bg-[#111] border border-[#262626] p-2 rounded">
              <div className="text-[10px] text-[#666] uppercase">Sun Sign</div>
              <div className="text-sm text-[#EDEDED]">{currentProfile.sign}</div>
            </div>
            <div className="bg-[#111] border border-[#262626] p-2 rounded">
              <div className="text-[10px] text-[#666] uppercase">Moon Sign</div>
              <div className="text-sm text-[#EDEDED]">{currentProfile.moon}</div>
            </div>
          </div>
        </div>

        {/* Overlay Actions (Visible on Drag) */}
        <motion.div 
          style={{ opacity: useTransform(x, [50, 150], [0, 1]) }}
          className="absolute top-10 left-10 border-4 border-[#27C93F] text-[#27C93F] px-4 py-2 rounded-lg font-bold text-2xl transform -rotate-12"
        >
          LIKE
        </motion.div>
        <motion.div 
          style={{ opacity: useTransform(x, [-150, -50], [1, 0]) }}
          className="absolute top-10 right-10 border-4 border-[#FF4F00] text-[#FF4F00] px-4 py-2 rounded-lg font-bold text-2xl transform rotate-12"
        >
          NOPE
        </motion.div>
      </motion.div>

      {/* Controls */}
      <div className="absolute -bottom-20 left-0 right-0 flex justify-center gap-6">
        <button 
          onClick={() => { controls.start({ x: -500, opacity: 0 }).then(nextCard) }}
          className="w-14 h-14 rounded-full bg-[#111] border border-[#333] text-[#FF4F00] flex items-center justify-center hover:bg-[#FF4F00] hover:text-black transition-all hover:scale-110"
        >
          <X className="w-6 h-6" />
        </button>
        <button 
          onClick={() => { controls.start({ x: 500, opacity: 0 }).then(nextCard) }}
          className="w-14 h-14 rounded-full bg-[#111] border border-[#333] text-[#27C93F] flex items-center justify-center hover:bg-[#27C93F] hover:text-black transition-all hover:scale-110"
        >
          <Check className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
}

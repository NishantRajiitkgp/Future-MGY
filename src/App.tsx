import { useState, useEffect } from 'react';
import Hero from './components/Hero';
import ReportsGrid from './components/ReportsGrid';
import ForecastTimeline from './components/ForecastTimeline';
import DashboardPreview from './components/DashboardPreview';
import AstroChat from './components/AstroChat';
import Observatory from './components/Observatory';
import CustomCursor from './components/CustomCursor';
import SpotlightGrid from './components/SpotlightGrid';

export default function App() {
  const [theme] = useState<'dark'>('dark');

  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <main className="min-h-screen w-full relative selection:bg-[#FF4F00] selection:text-white bg-[#050505] text-[#EDEDED]">
      <CustomCursor />
      
      {/* Global Background Grid */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <SpotlightGrid />
      </div>
      
      <div className="relative z-10">
        <Hero />
        <ReportsGrid />
        <ForecastTimeline />
        <DashboardPreview />
        <AstroChat />
        <Observatory theme={theme} />
        
        <footer className="py-12 text-center font-mono text-xs text-[#444] border-t border-[#262626] mt-20 bg-[#050505]">
          <p>© {new Date().getFullYear()} MGY. All rights reserved.</p>
          <p className="mt-2">SYSTEM STATUS: ONLINE</p>
        </footer>
      </div>
    </main>
  );
}

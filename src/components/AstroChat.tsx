import { motion, AnimatePresence } from 'motion/react';
import { Send, User, Sparkles, Terminal, Cpu } from 'lucide-react';
import React, { useState, useEffect, useRef } from 'react';

type CategoryId = 'self' | 'love' | 'work' | 'social';

const categories: { id: CategoryId; label: string }[] = [
  { id: 'self', label: 'Self_Kernel' },
  { id: 'love', label: 'Love_Protocol' },
  { id: 'work', label: 'Work_Process' },
  { id: 'social', label: 'Social_Network' },
];

const initialMessages: Record<CategoryId, { role: 'user' | 'ai'; text: string }[]> = {
  self: [
    { role: 'user', text: "Query: Current transit impact on identity?" },
    { role: 'ai', text: "Analyzing... Sun in 1st House. \n> Self-expression metrics: +15%. \n> Recommendation: Initiate personal projects." }
  ],
  love: [
    { role: 'user', text: "Query: Venus transit impact on 7th house?" },
    { role: 'ai', text: "Analyzing... Venus is currently traversing your 7th house sector. \n> Probability of partnership focus: 89%. \n> Warning: Mars square detected. Conflict potential elevated." }
  ],
  work: [
    { role: 'user', text: "Query: Mercury retrograde effect on career?" },
    { role: 'ai', text: "Analyzing... Mercury Retrograde in 10th House. \n> Communication delays probable. \n> Strategy: Review contracts, delay launches." }
  ],
  social: [
    { role: 'user', text: "Query: 11th House activity?" },
    { role: 'ai', text: "Analyzing... Jupiter entering 11th House. \n> Network expansion imminent. \n> Opportunity: Group collaborations favored." }
  ]
};

export default function AstroChat() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('love');
  const [chatHistory, setChatHistory] = useState(initialMessages);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const currentMessages = chatHistory[activeCategory];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [currentMessages, activeCategory, isTyping]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const newMessage = { role: 'user' as const, text: `Query: ${inputValue}` };
    
    setChatHistory(prev => ({
      ...prev,
      [activeCategory]: [...prev[activeCategory], newMessage]
    }));
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponses = [
        "Processing celestial data... \n> Alignment confirmed. \n> Outcome: Favorable.",
        "Analyzing planetary geometry... \n> Tense aspect detected. \n> Advice: Proceed with caution.",
        "Scanning star chart... \n> Energy levels: High. \n> Action: Execute immediately.",
        "Querying cosmic database... \n> Pattern match found. \n> Insight: Transformation imminent."
      ];
      const randomResponse = aiResponses[Math.floor(Math.random() * aiResponses.length)];
      
      setChatHistory(prev => ({
        ...prev,
        [activeCategory]: [...prev[activeCategory], { role: 'ai', text: randomResponse }]
      }));
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <section className="py-32 px-4 md:px-8 max-w-7xl mx-auto z-10 relative border-b border-[#262626]">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        
        {/* Text Content */}
        <div className="order-2 lg:order-1 sticky top-24">
          <div className="flex items-center gap-2 mb-6">
            <Cpu className="w-6 h-6 text-[#FF4F00]" />
            <span className="font-mono text-[#FF4F00] text-sm tracking-widest uppercase">AI Core</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">NEURAL ASTROLOGY</h2>
          <p className="text-[#888] text-lg mb-8 leading-relaxed">
            Direct interface with our astrological LLM. Trained on 5,000 years of celestial data.
            Select a data channel to begin inquiry.
          </p>
          
          <div className="space-y-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`
                  flex items-center justify-between w-full p-4 border transition-all duration-200 cursor-pointer group
                  ${activeCategory === cat.id 
                    ? 'border-[#FF4F00] bg-[#FF4F00]/5 text-[#FF4F00]' 
                    : 'border-[#262626] hover:border-[#444] text-[#666] hover:text-[#888]'}
                `}
              >
                <span className="font-mono uppercase tracking-widest text-sm">{cat.label}</span>
                <div className={`w-2 h-2 ${activeCategory === cat.id ? 'bg-[#FF4F00] animate-pulse' : 'bg-[#333] group-hover:bg-[#444]'}`} />
              </button>
            ))}
          </div>
        </div>

        {/* Chat Interface Mockup */}
        <div className="order-1 lg:order-2">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-[#050505] border border-[#262626] rounded-lg overflow-hidden shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#262626] bg-[#0A0A0A]">
              <div className="flex items-center gap-3">
                <Terminal className="w-4 h-4 text-[#666]" />
                <span className="font-mono text-xs text-[#888]">mgy-ai-client — v1.0</span>
              </div>
              <div className="flex gap-1.5">
                <div className="w-2 h-2 rounded-full bg-[#333]" />
                <div className="w-2 h-2 rounded-full bg-[#333]" />
              </div>
            </div>

            {/* Messages */}
            <div 
              ref={scrollRef}
              className="p-6 h-[400px] overflow-y-auto font-mono text-sm space-y-6 bg-grid-small scroll-smooth"
            >
              <AnimatePresence mode="popLayout">
                {currentMessages.map((msg, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                  >
                    <div className={`
                      w-6 h-6 flex items-center justify-center shrink-0 border border-[#333]
                      ${msg.role === 'ai' ? 'text-[#FF4F00]' : 'text-[#EDEDED]'}
                    `}>
                      {msg.role === 'ai' ? <Sparkles className="w-3 h-3" /> : <User className="w-3 h-3" />}
                    </div>
                    <div className={`
                      max-w-[80%] p-3 border
                      ${msg.role === 'ai' 
                        ? 'border-[#FF4F00]/30 bg-[#FF4F00]/5 text-[#FF4F00]' 
                        : 'border-[#333] bg-[#111] text-[#888]'}
                    `}>
                      {msg.text.split('\n').map((line, l) => (
                        <div key={l}>{line}</div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {isTyping && (
                <motion.div 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }}
                  className="flex gap-2 ml-10"
                >
                  <span className="w-1.5 h-3 bg-[#FF4F00] animate-pulse" />
                </motion.div>
              )}
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-[#262626] bg-[#0A0A0A] flex items-center gap-3">
              <span className="text-[#FF4F00] font-mono">{'>'}</span>
              <input 
                type="text" 
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Enter command..."
                className="w-full bg-transparent border-none focus:outline-none text-[#EDEDED] font-mono text-sm placeholder:text-[#444]"
              />
              <button 
                onClick={handleSendMessage}
                className="p-1 hover:text-[#FF4F00] text-[#444] transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

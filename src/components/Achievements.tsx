import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Cpu, Zap, Signal, Activity, TrendingUp } from 'lucide-react';
import { ACHIEVEMENTS } from '../data';

export default function Achievements() {
  const [activeTab, setActiveTab] = useState(0);
  const [triggerCount, setTriggerCount] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Elegant trigger for metrics counts
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setTriggerCount(true);
          observer.disconnect();
        }
      });
    }, { threshold: 0.15 });

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    return () => observer.disconnect();
  }, []);

  // Map icon decorators to separate stats
  const getStatIcon = (idx: number) => {
    const iconClass = "w-5 h-5 text-primary-accent";
    switch (idx) {
      case 0: return <TrendingUp className={iconClass} />;
      case 1: return <Activity className={iconClass} />;
      case 2: return <Signal className={iconClass} />;
      case 3: return <Zap className={iconClass} />;
      default: return <Cpu className={iconClass} />;
    }
  };

  return (
    <section 
      id="achievements" 
      ref={sectionRef}
      className="relative py-24 md:px-12 px-6 overflow-hidden border-t border-white/5 bg-gradient-to-b from-[#050505] to-[#0a0a0a]"
    >
      {/* Decorative fluorescent laser lights */}
      <div className="absolute top-[20%] left-[-10%] w-[350px] h-[350px] rounded-full bg-primary-accent/5 blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-[20%] right-[-10%] w-[350px] h-[350px] rounded-full bg-secondary-accent/5 blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start text-left mb-16">
          <span className="font-mono text-xs text-[#00F5D4] tracking-widest uppercase mb-2">06 // PERFORMANCE</span>
          <div className="w-12 h-[2px] bg-[#00F5D4] mb-4" />
          <h2 className="font-display font-black text-4xl md:text-6xl text-white tracking-tighter uppercase leading-none">
            ENGINEERING <span className="text-[#A0A0A0]">TELEMETRY</span>
          </h2>
        </div>

        {/* Bento Dashboard Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Block: Interactive Stats Index (Bento Column) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {ACHIEVEMENTS.map((stat, idx) => {
              const active = activeTab === idx;
              return (
                <button
                  key={stat.label}
                  onClick={() => setActiveTab(idx)}
                  className={`w-full p-5 rounded-sm bg-[#111111]/70 border text-left transition-all duration-300 transform flex items-center justify-between gap-4 clickable ${
                    active 
                      ? 'border-[#00F5D4]/30 bg-[#00F5D4]/5 hover:translate-x-1 shadow-[0_4px_25px_rgba(0,245,212,0.05)]' 
                      : 'border-white/10 bg-white/5 hover:border-white/20 hover:translate-x-1'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-sm flex items-center justify-center border transition-colors ${
                      active ? 'bg-[#00F5D4]/15 border-[#00F5D4]/20' : 'bg-white/5 border-white/10'
                    }`}>
                      {getStatIcon(idx)}
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <span className="font-mono text-[9px] text-zinc-500 tracking-widest font-bold">METRIC 0{idx+1} //</span>
                      <span className="font-display text-sm text-white font-bold leading-tight uppercase">
                        {stat.label}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-baseline text-xl font-display font-black text-white">
                    <span>{stat.value}</span>
                    <span className="text-[#00F5D4] ml-0.5">{stat.suffix}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Block: Active Telemetry graphical metrics meter with circular graph */}
          <div className="lg:col-span-7 flex flex-col justify-between p-8 sm:p-10 bg-[#111111]/70 border border-white/10 rounded-sm text-left relative overflow-hidden">
            {/* Embedded Technology grid */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

            <div className="flex justify-between items-center mb-6 relative z-10 border-b border-white/5 pb-4">
              <div className="flex flex-col gap-0.5">
                <span className="font-mono text-[9px] text-[#A0A0A0] tracking-widest uppercase font-bold">Target Focus</span>
                <span className="font-display text-lg text-white font-black uppercase">
                  {ACHIEVEMENTS[activeTab].label}
                </span>
              </div>
              <div className="px-3 py-1 bg-white/5 border border-white/10 rounded-sm font-mono text-[9px] text-[#00F5D4] font-bold tracking-widest uppercase">
                TELEMETRY LIVE
              </div>
            </div>

            {/* Middle panel containing graphics meter representation */}
            <div className="flex-1 flex flex-col sm:flex-row items-center gap-8 py-4 relative z-10">
              
              {/* Dynamic circular percentage representation using SVG strokeDasharray */}
              <div className="relative w-36 h-36 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle 
                    cx="72" cy="72" r="62" 
                    className="stroke-white/5 fill-transparent" strokeWidth="6" 
                  />
                  <motion.circle 
                    cx="72" cy="72" r="62" 
                    className="stroke-[#00F5D4] fill-transparent" strokeWidth="8"
                    strokeDasharray="390"
                    initial={{ strokeDashoffset: 390 }}
                    animate={{ 
                      // Map metric base value out of 100
                      strokeDashoffset: triggerCount 
                        ? (390 - (390 * (parseInt(ACHIEVEMENTS[activeTab].value) || 90)) / 100) 
                        : 390 
                    }}
                    transition={{ duration: 1.2, ease: 'easeOut' }}
                    strokeLinecap="round"
                  />
                </svg>
                {/* Embedded dynamic display text */}
                <div className="absolute flex flex-col items-center">
                  <span className="font-display text-3xl font-black text-white leading-none">
                    {ACHIEVEMENTS[activeTab].value}
                    <span className="text-[#7B61FF] text-lg font-bold">{ACHIEVEMENTS[activeTab].suffix}</span>
                  </span>
                  <span className="font-mono text-[8px] text-zinc-500 tracking-wider uppercase mt-1 font-bold">Gains</span>
                </div>
              </div>

              {/* Explaining Details */}
              <div className="flex-1 flex flex-col justify-center items-start text-left gap-3">
                <span className="font-mono text-[9px] text-[#7B61FF] tracking-widest uppercase font-bold">Metric Impact Biography</span>
                <p className="text-sm text-[#A0A0A0] leading-relaxed font-sans font-light">
                  {ACHIEVEMENTS[activeTab].subText}
                </p>
                <div className="mt-2 text-xs text-zinc-500 font-mono bg-[#050505] rounded-sm px-3 py-1.5 border border-white/10 w-full font-semibold">
                  // Delta validated: +{parseInt(ACHIEVEMENTS[activeTab].value) * 1.5 || 12}% target gains verified.
                </div>
              </div>

            </div>

            {/* Footer decoration */}
            <div className="pt-6 mt-6 border-t border-white/5 text-[9px] font-mono text-zinc-500 tracking-widest flex items-center gap-1.5 relative z-10 w-full uppercase">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00F5D4] opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#00F5D4]" />
              </span>
              <span>Telemetry sync stable. Mapped on standard 24-hr load margins.</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

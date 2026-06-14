import { useState } from 'react';
import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { SKILL_CATEGORIES } from '../data';

export default function Skills() {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);

  // Dynamic Lucide dynamic icon resolver
  const renderDynamicIcon = (iconName: string, colorClass: string) => {
    // Resolve dynamic Lucide icons using string keys from Icons mapping
    const DynamicIcon = (Icons as any)[iconName];
    if (DynamicIcon) {
      return <DynamicIcon className={`w-5 h-5 ${colorClass}`} />;
    }
    return <Icons.Code2 className={`w-5 h-5 ${colorClass}`} />;
  };

  return (
    <section
      id="skills"
      className="relative py-24 md:px-12 px-6 overflow-hidden border-t border-white/5 bg-gradient-to-b from-bg to-neutral-950/80"
    >
      {/* Visual background lights */}
      <div className="absolute top-1/4 right-[5%] w-96 h-96 rounded-full bg-secondary-accent/5 blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 left-[5%] w-96 h-96 rounded-full bg-primary-accent/5 blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section Header */}
        <div className="flex flex-col items-start text-left mb-16">
          <span className="font-mono text-xs text-[#7B61FF] tracking-widest uppercase mb-2">02 // TECHNOLOGIES</span>
          <div className="w-12 h-[2px] bg-[#7B61FF] mb-4" />
          <h2 className="font-display font-black text-4xl md:text-6xl text-white tracking-tighter uppercase leading-none">
            TECHNICAL <span className="text-[#A0A0A0]">SKILLS

            </span>
          </h2>
        </div>

        {/* Modular Grid Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

          {/* Left Block: Nav Menu and Active Skill progress list */}
          <div className="lg:col-span-7 flex flex-col items-start">

            {/* Category selection bar */}
            <div className="flex flex-wrap gap-2 mb-8 w-full border-b border-white/5 pb-4">
              {SKILL_CATEGORIES.map((category, idx) => {
                const active = activeCategoryIndex === idx;
                return (
                  <button
                    key={category.title}
                    onClick={() => setActiveCategoryIndex(idx)}
                    className={`px-4 py-2 text-xs font-display font-bold rounded-sm border transition-all duration-300 transform clickable uppercase ${active
                      ? 'bg-white border-white text-[#050505] shadow-[0_4px_15px_rgba(255,255,255,0.1)]'
                      : 'border-white/10 bg-white/5 text-[#A0A0A0] hover:text-white hover:border-white/30'
                      }`}
                  >
                    {category.title}
                  </button>
                );
              })}
            </div>

            {/* List of Skills inside active category */}
            <div className="flex flex-col gap-5 w-full">
              {SKILL_CATEGORIES[activeCategoryIndex].skills.map((skill) => (
                <div
                  key={skill.name}
                  className="glass-panel border-white/5 rounded-xl p-5 w-full flex flex-col gap-3 group hover:border-secondary-accent/25 hover:shadow-[0_4px_20px_rgba(123,97,255,0.05)] transition-all duration-300"
                >
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-secondary-accent/15 flex items-center justify-center border border-secondary-accent/20 group-hover:scale-105 transition-all duration-300">
                        {renderDynamicIcon(skill.iconName, 'text-secondary-accent')}
                      </div>
                      <span className="font-display text-sm text-white font-medium group-hover:text-primary-accent transition-colors duration-200">
                        {skill.name}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-primary-accent font-semibold">{skill.level}% Experience</span>
                  </div>

                  {/* Progressive visual bar timeline details */}
                  <div className="w-full h-[6px] bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                      className="h-full bg-gradient-to-r from-secondary-accent to-primary-accent rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Right Block: Experience Snapshot */}
          <div className="lg:col-span-5 flex flex-col justify-center items-center relative min-h-[360px] glass-panel border-white/5 rounded-2xl p-6 overflow-hidden">

            {/* Ambient Background Grid lines */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

            <div className="text-center mb-10 relative z-10 select-none">
              <span className="font-mono text-[9px] text-white/40 tracking-widest uppercase block mb-1">Quick Overview</span>
              <span className="font-display text-xl text-white font-medium">Core Capabilities</span>
            </div>

            <div className="flex flex-col gap-6 w-full max-w-sm relative z-10">
              <div className="flex justify-between items-center border-b border-white/5 pb-4 group">
                <span className="font-mono text-xs text-zinc-400 uppercase group-hover:text-white transition-colors duration-300">Frontend Architecture</span>
                <span className="font-display font-bold text-lg text-primary-accent">Advanced</span>
              </div>
              <div className="flex justify-between items-center border-b border-white/5 pb-4 group">
                <span className="font-mono text-xs text-zinc-400 uppercase group-hover:text-white transition-colors duration-300">Backend & Systems</span>
                <span className="font-display font-bold text-lg text-secondary-accent">Proficient</span>
              </div>
              <div className="flex justify-between items-center border-b border-white/5 pb-4 group">
                <span className="font-mono text-xs text-zinc-400 uppercase group-hover:text-white transition-colors duration-300">Database Design</span>
                <span className="font-display font-bold text-lg text-white">Intermediate</span>
              </div>
              <div className="flex justify-between items-center pb-2 group">
                <span className="font-mono text-xs text-zinc-400 uppercase group-hover:text-white transition-colors duration-300">AI Integration</span>
                <span className="font-display font-bold text-lg text-highlight-accent">Emerging</span>
              </div>
            </div>

            <div className="mt-12 flex justify-center gap-4 text-[9px] font-mono text-zinc-500 uppercase tracking-wider select-none relative z-10">
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-primary-accent" /> UI/UX
              </span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary-accent" /> LOGIC
              </span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-highlight-accent" /> DATA
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

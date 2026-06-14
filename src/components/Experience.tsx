import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { EXPERIENCE } from '../data';

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative py-24 md:px-12 px-6 overflow-hidden border-t border-white/5 bg-[#050505]"
    >
      {/* Decorative vertical timeline glow accents helper */}
      <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[1px] h-[70%] bg-gradient-to-b from-primary-accent via-secondary-accent to-transparent opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section Header */}
        <div className="flex flex-col items-start text-left mb-16">
          <span className="font-mono text-xs text-[#00F5D4] tracking-widest uppercase mb-2">03 // HISTORY</span>
          <div className="w-12 h-[2px] bg-[#00F5D4] mb-4" />
          <h2 className="font-display font-black text-4xl md:text-6xl text-white tracking-tighter uppercase leading-none">
            PROFESSIONAL <span className="text-[#A0A0A0]">EXPERIENCE</span>
          </h2>
        </div>

        {/* Timelines block structure */}
        <div className="relative max-w-4xl mx-auto pl-8 sm:pl-16 flex flex-col gap-16 text-left">

          {/* Vertical track bar */}
          <div className="absolute left-[15px] sm:left-[31px] top-4 bottom-4 w-[2px] bg-white/5" />

          {/* Map through EXPERIENCE list */}
          {EXPERIENCE.map((exp, index) => (
            <div key={exp.id} className="relative group">

              {/* Timeline custom active badge bullet node */}
              <div className="absolute -left-[25px] sm:-left-[49px] top-1.5 w-6 h-6 rounded-full bg-[#050505] border-2 border-[#00F5D4] flex items-center justify-center transition-transform duration-300 group-hover:scale-110 shadow-lg">
                <div className="w-1.5 h-1.5 rounded-full bg-[#00F5D4]" />
              </div>

              {/* Core Experience Card Content Container */}
              <div className="bg-[#111111]/70 border border-white/10 hover:border-white/20 rounded-sm p-6 sm:p-8 transition-all duration-350">

                {/* Meta details banner */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-white/5">
                  <div className="flex flex-col gap-1">
                    <span className="text-[#7B61FF] font-mono text-[9px] tracking-widest uppercase font-bold">
                      Experience 0{index + 1} //
                    </span>
                    <h3 className="font-display font-black text-lg md:text-xl text-white uppercase tracking-tight">
                      {exp.role}
                    </h3>
                  </div>

                  <div className="flex flex-col sm:items-end gap-1 font-mono text-xs text-zinc-400">
                    <span className="text-white font-medium flex items-center gap-1.5">
                      <Briefcase className="w-4 h-4 text-[#00F5D4]" /> {exp.company}
                    </span>
                    <span className="text-[10px] text-zinc-500 tracking-wider flex items-center gap-1.5 font-semibold">
                      <Calendar className="w-3.5 h-3.5" /> {exp.period}
                    </span>
                  </div>
                </div>

                {/* Technical detailed responsibilities checklist */}
                <div className="flex flex-col gap-3.5 mb-6 text-neutral-300">
                  <span className="font-display text-[10px] text-zinc-400 font-bold uppercase tracking-widest block mb-1">
                    Primary Responsibilities
                  </span>
                  {exp.responsibilities.map((resp, bIdx) => (
                    <div key={bIdx} className="flex items-start gap-3">
                      <div className="mt-1 flex-shrink-0">
                        <CheckCircle2 className="w-4 h-4 text-[#00F5D4]" />
                      </div>
                      <p className="text-xs md:text-sm text-[#A0A0A0] leading-relaxed font-light">
                        {resp}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Technologies deployed/used pills */}
                <div className="flex flex-wrap gap-1.5">
                  {exp.skillsUsed.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-md text-[10px] font-mono text-white/50 bg-white/2 border border-white/5 group-hover:text-primary-accent group-hover:border-primary-accent/20 transition-all duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

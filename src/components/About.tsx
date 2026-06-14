import { useState, useEffect, useRef } from 'react';
import { Calendar, Award, GraduationCap, Building2, User2, FileCheck2 } from 'lucide-react';

interface AboutProps {
  onOpenResume: () => void;
}

export default function About({ onOpenResume }: AboutProps) {
  const [experienceCount, setExperienceCount] = useState(0);
  const [projectsCount, setProjectsCount] = useState(0);
  const [usersCount, setUsersCount] = useState(0);
  const [techCount, setTechCount] = useState(0);
  const [aboutImgErr, setAboutImgErr] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Elegant Intersection Observer to trigger statistics counters on visual entrance
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Trigger the counters
          animateCounters();
          observer.disconnect(); // Animate once
        }
      });
    }, { threshold: 0.2 });

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const animateCounters = () => {
    // 1. Experience (target: 2)
    let c1 = 0;
    const t1 = setInterval(() => {
      c1 += 1;
      setExperienceCount(c1);
      if (c1 >= 2) clearInterval(t1);
    }, 150);

    // 2. Apps (target: 4)
    let c2 = 0;
    const t2 = setInterval(() => {
      c2 += 1;
      setProjectsCount(c2);
      if (c2 >= 4) clearInterval(t2);
    }, 100);

    // 3. Users (target: 500)
    let c3 = 0;
    const t3 = setInterval(() => {
      c3 += 20;
      if (c3 >= 500) {
        setUsersCount(500);
        clearInterval(t3);
      } else {
        setUsersCount(c3);
      }
    }, 30);

    // 4. Technologies (target: 10)
    let c4 = 0;
    const t4 = setInterval(() => {
      c4 += 1;
      setTechCount(c4);
      if (c4 >= 10) clearInterval(t4);
    }, 60);
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 md:px-12 px-6 overflow-hidden border-t border-white/5 bg-[#080808]/40"
    >
      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section Header */}
        <div className="flex flex-col items-start text-left mb-16">
          <span className="font-mono text-xs text-[#00F5D4] tracking-widest uppercase mb-2">01 // Biography</span>
          <div className="w-12 h-[2px] bg-[#00F5D4] mb-4" />
          <h2 className="font-display font-black text-4xl md:text-6xl text-white tracking-tighter uppercase leading-none">
            About <span className="text-[#A0A0A0]">Mukesh</span>
          </h2>
        </div>

        {/* Premium Split Layout Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Block: Photo Presentation */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[340px] aspect-[4/5] rounded-2xl overflow-hidden glass-card p-2 group">
              {/* Outer frame neon highlight borders */}
              <div className="absolute inset-0 border border-white/10 group-hover:border-primary-accent/30 rounded-2xl transition-colors duration-300" />

              <div className="relative w-full h-full rounded-xl overflow-hidden bg-bg flex items-center justify-center">
                {!aboutImgErr ? (
                  <img
                    src="/assets/mypass2.jpg"
                    alt="Mukesh Gondane About Picture"
                    className="w-full h-full object-cover filter grayscale brightness-90 saturate-50 transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0 group-hover:brightness-100"
                    referrerPolicy="no-referrer"
                    onError={() => setAboutImgErr(true)}
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#0c0c0c] to-[#181818] flex flex-col items-center justify-center p-6 border border-white/5">
                    <span className="font-display font-black text-6xl text-[#00F5D4] tracking-widest">MG</span>
                    <span className="font-mono text-[10px] text-zinc-400 tracking-wider mt-3 uppercase">MERN DEVELOPER</span>
                    <span className="font-mono text-[9px] text-zinc-600 tracking-widest uppercase mt-1">v2.0 SECURE CORE</span>
                  </div>
                )}

                {/* Absolute Floating Chip */}
                <div className="absolute bottom-4 left-4 right-4 glass-panel border-white/10 p-4 rounded-xl flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-secondary-accent/20 flex items-center justify-center border border-secondary-accent/30">
                    <User2 className="w-4 h-4 text-secondary-accent" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-display text-xs text-white uppercase tracking-wider">Mukesh Gondane</span>
                    <span className="font-mono text-[9px] text-white/50">Full Stack Software Developer</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Block: Biography & Educational Info */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <h3 className="font-display font-medium text-xl md:text-2xl text-white mb-4">
              Designing scalable backends, responsive networks, and beautiful visual frontends.
            </h3>

            <p className="text-sm md:text-base text-neutral-400 font-sans leading-relaxed mb-6">
              Based in Amravati, Maharashtra, India, I specialize in crafting interactive user experiences using the MERN stack, Laravel frameworks, and React Native mobile environments. With 2+ years of continuous software development and interns, I enjoy engineering JWT authentication mechanics, secure Role-Based Access Control configurations, and optimizing query structures to secure high performance margins.
            </p>

            <button
              onClick={onOpenResume}
              className="mb-8 px-6 py-3.5 bg-white/5 border border-white/10 text-[#00F5D4] hover:bg-[#00F5D4] hover:text-black hover:border-transparent font-display text-xs font-black uppercase tracking-widest flex items-center gap-2 rounded-sm transition-all duration-300 cursor-pointer"
            >
              <FileCheck2 className="w-4 h-4" /> VIEW DIGITAL CV / RESUME
            </button>

            {/* Core Credentials block (Education/Duration) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full mb-10">

              {/* Educational Card */}
              <div className="glass-panel rounded-xl p-5 border-white/5 hover:border-secondary-accent/20 transition-all duration-350">
                <div className="flex items-center gap-3 mb-3 text-secondary-accent">
                  <GraduationCap className="w-5 h-5" />
                  <span className="font-display text-xs font-semibold tracking-wider uppercase">Academic Record</span>
                </div>
                <div className="flex flex-col gap-1.5 text-left">
                  <span className="font-display text-sm text-white font-medium">B.E. in Computer Science & Engineering</span>
                  <span className="font-mono text-[9px] text-zinc-400 flex items-center gap-1">
                    <Building2 className="w-3 h-3" /> Sant Gadge Baba Amravati University
                  </span>
                  <div className="inline-flex items-center gap-2 mt-2 w-max px-2.5 py-1 rounded-md bg-white/5 text-[10px] font-mono text-primary-accent border border-white/5">
                    <Award className="w-3.5 h-3.5" /> CGPA: 8.2 / 10
                  </div>
                </div>
              </div>

              {/* Operating Framework / Experience duration */}
              <div className="glass-panel rounded-xl p-5 border-white/5 hover:border-secondary-accent/20 transition-all duration-350">
                <div className="flex items-center gap-3 mb-3 text-primary-accent">
                  <Calendar className="w-5 h-5" />
                  <span className="font-display text-xs font-semibold tracking-wider uppercase">Background summary</span>
                </div>
                <div className="flex flex-col gap-1.5 text-left">
                  <div className="flex justify-between items-center text-sm font-medium text-white mb-1">
                    <span>Active Experience</span>
                    <span className="text-primary-accent font-mono text-xs">2+ Years</span>
                  </div>
                  <span className="text-xs text-neutral-400 leading-relaxed font-sans">
                    Experienced in writing testable architectures, conducting DB optimization gains, deployment workflows and utilizing advanced AI coding interfaces.
                  </span>
                </div>
              </div>

            </div>

            {/* Simulated Animated Stats counter panel (matching high impact minimal telemetry numbers) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 w-full pt-6 border-t border-white/5">

              {/* Stat 1 */}
              <div className="flex flex-col items-start">
                <p className="text-3xl md:text-4xl font-black text-white leading-none font-display mb-1">
                  {experienceCount}
                  <span className="text-[#00F5D4] ml-0.5">+</span>
                </p>
                <span className="font-mono text-[9px] text-[#A0A0A0] uppercase tracking-widest leading-normal font-bold">
                  Years Exp
                </span>
              </div>

              {/* Stat 2 */}
              <div className="flex flex-col items-start">
                <p className="text-3xl md:text-4xl font-black text-white leading-none font-display mb-1">
                  {projectsCount}
                  <span className="text-[#7B61FF] ml-0.5">+</span>
                </p>
                <span className="font-mono text-[9px] text-[#A0A0A0] uppercase tracking-widest leading-normal font-bold">
                  Apps Shipped
                </span>
              </div>

              {/* Stat 3 */}
              <div className="flex flex-col items-start">
                <p className="text-3xl md:text-4xl font-black text-white leading-none font-display mb-1">
                  {usersCount}
                  <span className="text-[#00F5D4] ml-0.5">+</span>
                </p>
                <span className="font-mono text-[9px] text-[#A0A0A0] uppercase tracking-widest leading-normal font-bold">
                  Users Served
                </span>
              </div>

              {/* Stat 4 */}
              <div className="flex flex-col items-start">
                <p className="text-3xl md:text-4xl font-black text-white leading-none font-display mb-1">
                  {techCount}
                  <span className="text-[#7B61FF] ml-0.5">+</span>
                </p>
                <span className="font-mono text-[9px] text-[#A0A0A0] uppercase tracking-widest leading-normal font-bold">
                  Tech Stacked
                </span>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

import React, { useRef, useState, useEffect } from 'react';
import { Github, ExternalLink, Award, Check } from 'lucide-react';
import { PROJECTS } from '../data';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ProjectCardProps {
  project: typeof PROJECTS[0];
  index: number;
  total: number;
  key?: React.Key;
}

function ProjectCard({ project, index, total }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const rotateY = ((e.clientX - rect.left - rect.width / 2) / (rect.width / 2)) * 6;
    const rotateX = -((e.clientY - rect.top - rect.height / 2) / (rect.height / 2)) * 6;
    setCoords({ x: rotateY, y: rotateX });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setCoords({ x: 0, y: 0 });
  };

  const isEven = index % 2 === 0;

  return (
    <div
      className="card-sticky-wrapper w-full"
      style={{
        position: 'sticky',
        top: `calc(15vh + ${index * 20}px)`,
        zIndex: index + 1,
      }}
    >
      <div
        ref={cardRef}
        className="card-inner relative rounded-xl overflow-hidden border border-white/10 bg-[#0d0d0d] group cursor-pointer shadow-2xl"
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `perspective(1200px) rotateX(${coords.y}deg) rotateY(${coords.x}deg)`,
          transition: isHovered
            ? 'box-shadow 0.3s, border-color 0.3s'
            : 'transform 0.5s ease-out, box-shadow 0.3s, border-color 0.3s',
          boxShadow: isHovered
            ? '0 20px 50px -10px rgba(0,245,212,0.15)'
            : '0 10px 30px -10px rgba(0,0,0,0.6)',
          borderColor: isHovered ? 'rgba(0,245,212,0.3)' : 'rgba(255,255,255,0.1)',
        }}
      >
        {/* Top accent */}
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#00F5D4] via-[#7B61FF] to-transparent opacity-40 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Card number badge */}
        <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-white/5 border border-white/10 flex items-center justify-center z-10">
          <span className="font-mono text-[9px] text-[#00F5D4] font-bold">0{index + 1}</span>
        </div>

        <div className={`flex flex-col md:flex-row ${!isEven ? 'md:flex-row-reverse' : ''} h-full`}>
          {/* Image */}
          <div className="w-full md:w-5/12 relative overflow-hidden bg-[#050505] min-h-[200px]">
            <img
              src={project.imageUrl}
              alt={project.title}
              className="w-full h-full object-cover absolute inset-0 grayscale brightness-75 saturate-50 group-hover:grayscale-0 group-hover:brightness-95 group-hover:saturate-100 group-hover:scale-105 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            {/* Category badge */}
            <div className="absolute bottom-3 left-3 bg-[#050505]/90 border border-white/10 rounded px-2 py-0.5 text-[8px] font-mono font-bold text-[#00F5D4] uppercase tracking-widest z-10">
              {project.category}
            </div>
          </div>

          {/* Content */}
          <div className="w-full md:w-7/12 flex flex-col gap-3 p-5 md:p-6">
            <div>
              <h3 className="font-display font-black text-xl text-white group-hover:text-[#00F5D4] transition-colors duration-200 uppercase tracking-tight leading-tight mb-1.5">
                {project.title}
              </h3>
              <p className="text-[11px] text-[#888] font-sans leading-relaxed font-light line-clamp-3">
                {project.description}
              </p>
            </div>

            {/* Highlights */}
            <div className="flex flex-col gap-1 border-y border-white/5 py-2.5">
              <span className="font-mono text-[8px] text-zinc-500 uppercase tracking-widest font-bold mb-1">Key Deliverables</span>
              {project.highlights.slice(0, 2).map((hlt) => (
                <div key={hlt} className="flex items-start gap-1.5">
                  <Check className="w-3 h-3 text-[#00F5D4] mt-0.5 flex-shrink-0" />
                  <span className="text-[10px] text-[#999] font-light leading-snug">{hlt}</span>
                </div>
              ))}
            </div>

            {/* Achievement */}
            {project.achievements && (
              <div className="rounded border border-[#7B61FF]/20 bg-[#7B61FF]/5 p-2 flex gap-1.5 items-start mt-1">
                <Award className="w-3 h-3 text-[#7B61FF] mt-0.5 flex-shrink-0" />
                <span className="text-[9px] text-zinc-300 italic font-sans leading-snug line-clamp-2">
                  "{project.achievements}"
                </span>
              </div>
            )}

            {/* Tech pills */}
            <div className="flex flex-wrap gap-1 mt-auto pt-2">
              {project.stack.map((item) => (
                <span
                  key={item}
                  className="px-1.5 py-0.5 rounded-sm text-[8px] font-mono font-medium text-zinc-500 bg-white/5 border border-white/8 group-hover:text-zinc-300 transition-colors uppercase"
                >
                  {item}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex gap-2 mt-2">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-2 rounded-sm border border-white/10 hover:border-white/30 bg-white/5 hover:bg-white/10 text-[9px] font-display font-bold uppercase tracking-wider text-white flex items-center justify-center gap-1.5 transition-all duration-200"
              >
                <Github className="w-3 h-3" /> Code
              </a>
              <button
                onClick={() => alert(`Launching live demo for ${project.title}!`)}
                className="flex-1 py-2 rounded-sm text-[9px] font-display font-bold uppercase tracking-wider text-black bg-white hover:bg-[#00F5D4] transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                Demo <ExternalLink className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const cards = gsap.utils.toArray<HTMLElement>('.card-sticky-wrapper');
    if (!cards.length) return;

    cards.forEach((card, i) => {
      const inner = card.querySelector('.card-inner') as HTMLElement;
      
      // Initial state: Flipped on Y-axis (facing sideways)
      gsap.set(inner, {
        rotationY: 90,
        opacity: 0,
        transformPerspective: 1200,
        transformOrigin: "left center"
      });

      // 1. Flip into view animation (fires once when card scrolls into view)
      ScrollTrigger.create({
        trigger: card,
        start: "top 85%",
        onEnter: () => {
          gsap.to(inner, {
            rotationY: 0,
            opacity: 1,
            duration: 1.1,
            ease: "power3.out",
            clearProps: "rotationY,opacity,transformOrigin" // Clear so 3D tilt hover still works
          });
        },
        onLeaveBack: () => {
          // Reset to flipped state when scrolling back up past the card
          gsap.set(inner, {
            rotationY: 90,
            opacity: 0,
            transformPerspective: 1200,
            transformOrigin: "left center"
          });
        }
      });

      // 2. Scale down and dim when the NEXT card overlaps it
      if (i < cards.length - 1) {
        gsap.to(inner, {
          scale: 0.95 - (i * 0.01),
          opacity: 0.5,
          scrollTrigger: {
            trigger: cards[i + 1],
            start: "top top+=100", // Start scaling when next card is close
            end: "top center",
            scrub: true,
          },
        });
      }
    });

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <section
      id="projects"
      className="relative border-t border-white/5 bg-[#050505] py-24"
    >
      {/* Section header */}
      <div className="md:px-12 px-6 mb-16">
        <div className="max-w-3xl mx-auto flex flex-col items-center text-center">
          <span className="font-mono text-[10px] text-[#00F5D4] tracking-widest uppercase mb-2">04 // SELECTIONS</span>
          <div className="w-8 h-[2px] bg-[#00F5D4] mb-4" />
          <h2 className="font-display font-black text-4xl md:text-5xl text-white tracking-tighter uppercase leading-none">
            CREATIVE <br className="md:hidden" /> <span className="text-[#A0A0A0]">PORTFOLIO</span>
          </h2>
          <p className="mt-3 text-xs text-zinc-500 font-sans font-light">
            Scroll to stack through projects ↓
          </p>
        </div>
      </div>

      {/* Cards Container */}
      <div
        ref={sectionRef}
        className="relative md:px-12 px-6 pb-32"
      >
        <div className="flex flex-col gap-12 relative w-full max-w-3xl mx-auto">
          {PROJECTS.map((proj, idx) => (
            <ProjectCard key={proj.id} project={proj} index={idx} total={PROJECTS.length} />
          ))}
        </div>
      </div>
    </section>
  );
}

import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Github, Linkedin, Mail, Download, MessageSquare, ChevronRight } from 'lucide-react';
import gsap from 'gsap';

interface HeroProps {
  onOpenResume: () => void;
}

export default function Hero({ onOpenResume }: HeroProps) {
  const [typedTitle, setTypedTitle] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [imgErr, setImgErr] = useState(false);
  const rightFrameRef = useRef<HTMLDivElement>(null);

  const roles = [
    'Full Stack Developer',
    'MERN Stack Engineer',
    'Laravel Specialist',
    'React Native Architect',
    'AI-Powered Builder'
  ];

  // 1. Sleek modular Typewriting loop
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentFullTitle = roles[roleIndex];
    
    if (isDeleting) {
      timer = setTimeout(() => {
        setTypedTitle(prev => prev.slice(0, -1));
      }, 50);
    } else {
      timer = setTimeout(() => {
        setTypedTitle(currentFullTitle.slice(0, typedTitle.length + 1));
      }, 100);
    }

    if (!isDeleting && typedTitle === currentFullTitle) {
      // Pause at full term
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && typedTitle === '') {
      setIsDeleting(false);
      setRoleIndex(prev => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [typedTitle, isDeleting, roleIndex]);

  // 2. Parallax mouse tracking on right frame
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!rightFrameRef.current) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      
      const xPercent = (clientX / innerWidth - 0.5) * 30; // degrees
      const yPercent = (clientY / innerHeight - 0.5) * -30;

      gsap.to(rightFrameRef.current, {
        rotateY: xPercent,
        rotateX: yPercent,
        duration: 0.8,
        ease: 'power2.out',
        transformPerspective: 1000
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center pt-28 pb-20 overflow-hidden md:px-12 px-6"
    >
      {/* Background Orbs (Atmospheric Gradient from requested theme) */}
      <div className="absolute top-[-100px] right-[-100px] w-[500px] h-[500px] bg-[#00F5D4] rounded-full blur-[150px] opacity-10 pointer-events-none -z-10"></div>
      <div className="absolute bottom-[-100px] left-[-100px] w-[500px] h-[500px] bg-[#7B61FF] rounded-full blur-[150px] opacity-10 pointer-events-none -z-10"></div>

      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Hand: Hero Information */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          
          {/* Status Badge styled with theme aesthetics */}
          <div className="inline-block px-3 py-1.5 bg-white/5 border border-white/10 rounded-full mb-6">
            <span className="text-xs tracking-widest text-[#00F5D4] font-bold uppercase font-mono">
              AVAILABLE FOR PROJECTS
            </span>
          </div>

          {/* Full Name Display */}
          <h1 className="font-display font-black text-6xl md:text-8xl xl:text-9xl leading-[0.95] tracking-tighter mb-4 uppercase">
            Mukesh<br />
            <span className="text-[#A0A0A0]">Gondane</span>
          </h1>

          {/* Typing Carousel Header */}
          <div className="h-10 text-lg md:text-2xl font-display font-medium text-[#A0A0A0] flex items-center mb-6">
            <span>Specialization: </span>
            <span className="text-white ml-2 border-r-2 border-[#00F5D4] px-1 font-mono tracking-tight font-semibold bg-white/5 py-0.5 rounded">
              {typedTitle}
            </span>
          </div>

          {/* Concise Bio */}
          <p className="text-sm md:text-base text-[#A0A0A0] font-sans leading-relaxed max-w-xl mb-8 font-light">
            Architecting scalable <span className="text-white font-medium">Full-Stack</span> digital experiences with modern web technologies, Laravel ecosystems, and high-performance cross-platform networks.
          </p>

          {/* Call-to-action buttons */}
          <div className="flex flex-wrap items-center gap-4 mb-10 w-full sm:w-auto">
            <button 
              onClick={() => handleScrollToSection('projects')}
              className="px-8 py-4 bg-white text-black font-bold rounded-sm text-sm hover:bg-[#00F5D4] hover:text-black transition-colors duration-300 pointer-events-auto flex items-center gap-2 font-display uppercase tracking-wider cursor-pointer"
            >
              View Projects <ChevronRight className="w-4 h-4" />
            </button>
            
            <a 
              href="mailto:mukeshgondane40@gmail.com"
              className="px-8 py-4 border border-white/20 font-bold rounded-sm text-sm hover:border-white hover:bg-white/5 transition-all duration-300 flex items-center gap-2 font-display uppercase tracking-wider"
            >
              Contact Me <MessageSquare className="w-4 h-4 text-primary-accent" />
            </a>

            <button 
              onClick={onOpenResume}
              className="px-4 py-4 rounded-sm text-xs font-display font-medium tracking-wider text-neutral-400 hover:text-white transition-all duration-200 flex items-center gap-2 border border-transparent hover:border-white/5 cursor-pointer bg-transparent"
            >
              <Download className="w-4 h-4" /> CV / RESUME
            </button>
          </div>

          {/* Social rails */}
          <div className="flex items-center gap-4">
            <span className="font-mono text-[9px] tracking-widest text-[#A0A0A0] uppercase font-bold">Connect Links</span>
            <div className="w-12 h-[1px] bg-white/10" />
            <div className="flex items-center gap-3">
              <a 
                href="https://github.com/Mukesh-coder" 
                target="_blank" 
                rel="noreferrer" 
                className="w-9 h-9 rounded-sm flex items-center justify-center border border-white/10 hover:border-[#00F5D4] hover:bg-white/5 text-neutral-400 hover:text-[#00F5D4] transition-all duration-300 pointer-events-auto"
                aria-label="GitHub Developer Portal"
              >
                <Github className="w-4 h-4" />
              </a>
              <a 
                href="https://linkedin.com/in/mukesh-gondane" 
                target="_blank" 
                rel="noreferrer" 
                className="w-9 h-9 rounded-sm flex items-center justify-center border border-white/10 hover:border-[#00F5D4] hover:bg-white/5 text-neutral-400 hover:text-[#00F5D4] transition-all duration-300 pointer-events-auto"
                aria-label="LinkedIn Professional profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a 
                href="mailto:mukeshgondane40@gmail.com" 
                className="w-9 h-9 rounded-sm flex items-center justify-center border border-white/10 hover:border-[#00F5D4] hover:bg-white/5 text-neutral-400 hover:text-[#00F5D4] transition-all duration-300 pointer-events-auto"
                aria-label="Developer Email Address"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Right Hand: Visual mockups with Clean Minimalist rotate layouts */}
        <div className="lg:col-span-5 flex justify-center items-center pointer-events-none select-none">
          <div className="relative w-full max-w-[320px] aspect-[4/5]">
            
            <div 
              ref={rightFrameRef} 
              className="relative w-full h-full"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Outer border shape from the design HTML */}
              <div className="absolute inset-0 border border-[#00F5D4]/40 rounded-2xl -rotate-3 transition-transform duration-300"></div>

              {/* Core Image container rotated to mimic premium 3D design cards */}
              <div className="absolute inset-0 bg-[#111111] border border-white/10 rounded-2xl rotate-3 shadow-2xl overflow-hidden flex flex-col justify-between p-6">
                
                <div className="flex justify-between items-center text-[9px] font-mono text-[#A0A0A0]">
                  <span>MERN STACK ENGINE</span>
                  <span>v2.0 // ACTIVE</span>
                </div>

                <div className="flex-1 flex items-center justify-center py-4 relative">
                  <div className="w-[170px] h-[170px] rounded-full relative overflow-hidden flex items-center justify-center border border-white/10 bg-[#0e0e0e]">
                    {!imgErr ? (
                      <img 
                        src="/assets/mypass2.jpg" 
                        alt="Mukesh Gondane Portrait" 
                        className="w-full h-full object-cover filter grayscale contrast-125 brightness-90 saturate-50 hover:grayscale-0 hover:scale-105 duration-500 transition-all"
                        referrerPolicy="no-referrer"
                        onError={() => setImgErr(true)}
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-tr from-[#050505] to-[#151515] flex flex-col items-center justify-center">
                        <span className="font-display font-black text-4xl text-[#00F5D4] tracking-widest">MG</span>
                        <span className="font-mono text-[8px] text-[#7B61FF] tracking-wider mt-1 uppercase">CODE CORE</span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                  </div>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 font-mono text-[8px] text-[#A0A0A0] flex justify-between items-center">
                  <span className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00F5D4] animate-ping" />
                    SECURE TRANSIT
                  </span>
                  <span>LATENCY: 120MS</span>
                </div>

              </div>

              {/* Floating Code Badges (as given in minimal theme specification) */}
              <div className="absolute -top-4 -right-12 p-3 bg-[#111111] border border-white/10 rounded-lg shadow-xl" style={{ transform: 'translateZ(30px)' }}>
                <code className="text-xs text-[#00F5D4] font-mono">npm install magic</code>
              </div>
              
              <div className="absolute bottom-12 -left-12 p-3 bg-[#111111] border border-white/10 rounded-lg shadow-xl" style={{ transform: 'translateZ(30px)' }}>
                <span className="text-xs font-bold text-white uppercase tracking-wider font-display">2+ YEARS EXP</span>
              </div>

            </div>
            
          </div>
        </div>

      </div>
    </section>
  );
}

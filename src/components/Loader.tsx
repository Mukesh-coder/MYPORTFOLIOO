import { useState, useEffect } from 'react';
import gsap from 'gsap';

interface LoaderProps {
  onComplete: () => void;
  key?: any;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0);
  const [activeSnippet, setActiveSnippet] = useState(0);

  const snippets = [
    'Initializing Gondane portfolio compilation runtime...',
    'Fetching core dependencies [React 19.0, TypeScript 5.8, GSAP]...',
    'Injecting 2+ years of verified software engineering experience...',
    'Loading MERN stack (MongoDB, Express, React, Node) templates...',
    'Compiling Laravel REST API routers and MySQL models...',
    'Configuring secure JWT and RBAC security tunnels...',
    'Translating React Native mobile components at 60 FPS...',
    'Bootstrapping AI-backed prompt guidelines [Claude, Gemini]...',
    'Injecting high-performance database query optimizations...',
    'Rendering interactive Three.js 3D star catalogs...',
    'All systems operational. Launching portfolio context.'
  ];

  useEffect(() => {
    // 1. Progress increment timer
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        // Random premium-feeling progressive increments
        const remaining = 100 - prev;
        const jump = Math.max(1, Math.floor(Math.random() * Math.min(15, remaining)));
        return Math.min(100, prev + jump);
      });
    }, 150);

    // 2. Typing snippet cycle timer
    const snippetInterval = setInterval(() => {
      setActiveSnippet((prev) => (prev + 1) % snippets.length);
    }, 1400);

    return () => {
      clearInterval(interval);
      clearInterval(snippetInterval);
    };
  }, []);

  useEffect(() => {
    if (progress === 100) {
      // 3. Play GSAP smooth fadeout and sweep transition
      const tl = gsap.timeline({
        onComplete: onComplete
      });

      tl.to('.loader-snippet, .loader-counter', {
        opacity: 0,
        y: -20,
        duration: 0.4,
        stagger: 0.1,
        ease: 'power3.in'
      });

      tl.to('.loader-logo', {
        scale: 0.8,
        opacity: 0,
        duration: 0.5,
        ease: 'power3.inOut'
      }, '-=0.2');

      tl.to('.loader-panel', {
        yPercent: -100,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power4.inOut'
      }, '-=0.1');
    }
  }, [progress, onComplete]);

  return (
    <div id="loader" className="fixed inset-0 z-100 flex flex-col justify-between overflow-hidden">
      {/* Visual Split Overlay Panels driven by GSAP */}
      <div className="absolute inset-0 flex flex-col pointer-events-none">
        <div className="loader-panel flex-1 bg-neutral-950 border-b border-white/5" />
        <div className="loader-panel flex-1 bg-neutral-950" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-101 flex-1 flex flex-col items-center justify-center px-6">
        <div className="w-full max-w-xl flex flex-col items-center">
          
          {/* Mukesh Logo Animation Frame */}
          <div className="loader-logo flex items-center justify-center mb-8 relative">
            <div className="absolute inset-0 bg-primary-accent/20 blur-xl rounded-full animate-pulse-slow active" />
            <div className="w-16 h-16 rounded-2xl glass-panel flex items-center justify-center border-primary-accent/30 relative">
              <span className="font-display font-medium text-3xl text-primary-accent">M</span>
              <div className="absolute top-0 right-0 w-2 h-2 rounded-full bg-secondary-accent animate-ping" />
            </div>
          </div>

          {/* Core progress count */}
          <div className="loader-counter select-none text-center mb-8">
            <span className="font-display font-bold text-7xl md:text-8xl tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">
              {progress}
            </span>
            <span className="font-display font-bold text-lg md:text-xl text-primary-accent ml-2">%</span>
          </div>

          {/* Dynamic simulated typewriter snippets */}
          <div className="loader-snippet h-12 w-full text-center">
            <div className="font-mono text-xs md:text-sm text-neutral-400 tracking-wide select-none transition-all duration-300 transform">
              <span className="text-secondary-accent mr-2">&gt;_</span>
              {snippets[activeSnippet]}
            </div>
          </div>

          {/* Progress bar timeline indicator */}
          <div className="w-48 h-[2px] bg-white/10 rounded-full overflow-hidden mt-6 relative">
            <div 
              className="h-full bg-gradient-to-r from-primary-accent to-secondary-accent rounded-full transition-all duration-150 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

        </div>
      </div>

      {/* Minimal Footer Signature */}
      <div className="relative z-101 p-6 flex justify-between items-center text-[10px] font-mono text-white/30 tracking-widest border-t border-white/5 bg-neutral-950/20 backdrop-blur-md">
        <span>MUKESH GONDANE // DEPLOYMENT RUNTIME v1.0</span>
        <span>LOCATION: AMRAVATI, IND</span>
      </div>
    </div>
  );
}

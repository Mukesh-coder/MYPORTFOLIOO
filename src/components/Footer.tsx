import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { NAVIGATION_ITEMS } from '../data';

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer id="footer-signature" className="relative border-t border-white/5 bg-[#050505] py-12 md:px-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        
        {/* Left Side: Brand Logo */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-2 select-none">
          <a 
            href="#home" 
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center gap-2 font-display font-black text-sm text-white hover:text-[#00F5D4] transition-colors tracking-tight uppercase"
          >
            <div className="w-8 h-8 rounded-sm border border-white/10 bg-white/5 flex items-center justify-center font-black text-white">
              M
            </div>
            <span>MUKESH GONDANE</span>
          </a>
          <span className="font-mono text-[9px] text-[#A0A0A0] tracking-widest leading-loose uppercase font-bold">
            Full Stack Software Developer
          </span>
        </div>

        {/* Middle: Sticky anchor links map */}
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 uppercase">
          {NAVIGATION_ITEMS.map((item) => (
            <a 
              key={item.id} 
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="font-display text-[10px] font-bold text-zinc-500 hover:text-[#00F5D4] tracking-widest transition-colors duration-200"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Right Side: Back to top and socials container */}
        <div className="flex items-center gap-6">
          {/* Social icons */}
          <div className="flex items-center gap-3 text-neutral-500">
            <a 
              href="https://github.com/Mukesh-coder" 
              target="_blank" 
              rel="noreferrer" 
              className="hover:text-[#00F5D4] transition-colors"
              aria-label="GitHub Portal"
            >
              <Github className="w-4 h-4" />
            </a>
            <a 
              href="https://linkedin.com/in/mukesh-gondane" 
              target="_blank" 
              rel="noreferrer" 
              className="hover:text-[#00F5D4] transition-colors"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a 
              href="mailto:mukeshgondane40@gmail.com" 
              className="hover:text-[#00F5D4] transition-colors"
              aria-label="Email Channel"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

          <div className="w-[1px] h-4 bg-neutral-800" />

          {/* Elevated Back to top action */}
          <button
            onClick={handleScrollToTop}
            className="w-10 h-10 rounded-sm bg-white/5 border border-white/10 hover:border-white/30 text-[#00F5D4] hover:text-white transition-all duration-300 flex items-center justify-center transform hover:-translate-y-0.5 clickable cursor-pointer"
            aria-label="Scroll back layout to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* Extreme bottom copyright signature details */}
      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-mono text-zinc-600 tracking-wider font-bold">
        <span>© {new Date().getFullYear()} MUKESH GONDANE. ALL RIGHTS RESERVED.</span>
        <span>DESIGNED FOR FUTURE-COMPATIBILITIES v1.0</span>
      </div>
    </footer>
  );
}

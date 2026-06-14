import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { NAVIGATION_ITEMS } from '../data';

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // 1. Sticky solid/blur backdrop trigger
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // 2. Progress percentage logic
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }

      // 3. Simple section detection
      const sections = ['home', 'about', 'skills', 'experience', 'projects', 'achievements', 'contact'];
      const scrollPosition = window.scrollY + 150; // offset for triggers

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const topOffset = element.offsetTop - 80; // nav buffer size
      window.scrollTo({
        top: topOffset,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      {/* 1. Scrolling progress height indicator */}
      <div 
        className="fixed top-0 left-0 h-[4px] bg-gradient-to-r from-[#00F5D4] via-[#7B61FF] to-[#00F5D4] z-[9999] transition-all duration-75 shadow-[0_1px_12px_#00F5D4]"
        style={{ width: `${scrollProgress}%` }}
      />

      <header 
        id="navbar-header"
        className={`fixed top-0 left-0 w-full z-99 transition-all duration-300 ${
          isScrolled 
            ? 'py-3 bg-bg/80 backdrop-blur-xl border-b border-white/5' 
            : 'py-6 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Brand Logo - Mukesh Gondane */}
          <a 
            href="#home" 
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center gap-3 group relative pointer-events-auto"
          >
            {/* Ambient logo using design HTML gradient */}
            <div className="relative w-8 h-8 rounded-lg bg-gradient-to-tr from-[#00F5D4] to-[#7B61FF] flex items-center justify-center font-display font-black text-sm text-[#050505] shadow-lg">
              MG
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-sm tracking-tight text-white group-hover:text-[#00F5D4] transition-colors duration-200">
                MG.
              </span>
              <span className="font-mono text-[8px] text-[#A0A0A0] tracking-widest leading-none mt-0.5 font-semibold">
                COMPILER LIVE
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav id="desktop-nav" className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#A0A0A0]">
            {NAVIGATION_ITEMS.map((item) => {
              const active = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`font-display text-xs tracking-wide transition-colors duration-300 capitalize ${
                    active ? 'text-white' : 'hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Call To Action button (Desktop) */}
          <div className="hidden lg:flex items-center gap-4">
            <a 
              href="#contact" 
              onClick={(e) => handleNavClick(e, '#contact')}
              className="px-5 py-2 border border-[#00F5D4]/30 rounded-full text-xs font-bold text-[#00F5D4] hover:bg-[#00F5D4]/10 transition-colors duration-200 uppercase cursor-pointer"
            >
              HIRE ME
            </a>
          </div>

          {/* Mobile Menu Hamburger button */}
          <button 
            id="mobile-menu-trigger"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all duration-200 text-white"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-[#00F5D4]" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer/Overlay menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            id="mobile-nav-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed inset-x-0 top-[70px] z-98 lg:hidden bg-[#0d0d0d]/95 border-b border-white/10 rounded-b-2xl overflow-hidden shadow-2xl p-6 flex flex-col gap-6"
          >
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[9px] text-white/30 tracking-widest mb-2 uppercase">Navigation</span>
              {NAVIGATION_ITEMS.map((item) => {
                const active = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`flex items-center justify-between p-3 rounded-xl transition-all duration-200 ${
                      active 
                        ? 'bg-[#00F5D4]/10 border border-[#00F5D4]/20 text-[#00F5D4] font-bold' 
                        : 'hover:bg-white/5 border border-transparent text-zinc-400 hover:text-white'
                    }`}
                  >
                    <span className="font-display text-sm">{item.label}</span>
                    <span className="font-mono text-[10px] text-white/40">0{NAVIGATION_ITEMS.indexOf(item) + 1}</span>
                  </a>
                );
              })}
            </div>

            <div className="pt-4 border-t border-white/5 flex flex-col gap-4">
              <a 
                href="#contact" 
                onClick={(e) => handleNavClick(e, '#contact')}
                className="w-full py-3.5 rounded-sm text-center text-xs font-display font-black uppercase tracking-widest text-[#050505] bg-white hover:bg-[#00F5D4] transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                Let's Collaborate <ArrowUpRight className="w-4 h-4" />
              </a>

              {/* Mobile Social Rail links */}
              <div className="flex items-center justify-center gap-6 mt-2 text-white/50">
                <a href="https://github.com/Mukesh-coder" target="_blank" rel="noreferrer" className="hover:text-[#00F5D4] transition-colors">
                  <Github className="w-5 h-5" />
                </a>
                <a href="https://linkedin.com/in/mukesh-gondane" target="_blank" rel="noreferrer" className="hover:text-[#00F5D4] transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="mailto:mukeshgondane40@gmail.com" className="hover:text-[#00F5D4] transition-colors">
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

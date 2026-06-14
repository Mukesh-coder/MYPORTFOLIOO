import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Printer, 
  Download, 
  Mail, 
  Linkedin, 
  Github, 
  Briefcase, 
  GraduationCap, 
  Award, 
  Cpu, 
  Search, 
  MapPin, 
  Phone, 
  Check, 
  FileText,
  FileCheck,
  Send
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const resumeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  const handlePrint = () => {
    window.print();
  };

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2000);
  };

  // Helper to highlight search keywords
  const highlightText = (text: string) => {
    if (!searchTerm.trim()) return text;
    const parts = text.split(new RegExp(`(${searchTerm})`, 'gi'));
    return (
      <>
        {parts.map((part, index) => 
          part.toLowerCase() === searchTerm.toLowerCase() ? (
            <mark key={index} className="bg-[#00F5D4]/30 text-white font-semibold py-0.5 rounded-sm">
              {part}
            </mark>
          ) : (
            part
          )
        )}
      </>
    );
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div 
        id="resume-modal-backdrop"
        className="fixed inset-0 bg-[#020202]/95 backdrop-blur-md z-[99999] flex items-center justify-center p-0 sm:p-6 overflow-y-auto"
        onClick={onClose}
      >
        {/* Printable Section Shield Overlay and Styling controls */}
        <style dangerouslySetInnerHTML={{__html: `
          @media print {
            body * {
              visibility: hidden !important;
            }
            #resume-print-content, #resume-print-content * {
              visibility: visible !important;
            }
            #resume-print-content {
              position: absolute !important;
              left: 0 !important;
              top: 0 !important;
              width: 100% !important;
              background: white !important;
              color: black !important;
              padding: 0 !important;
              margin: 0 !important;
              box-shadow: none !important;
            }
            #resume-print-content mark {
              background: transparent !important;
              color: black !important;
              font-weight: normal !important;
            }
            /* Hide print unnecessary buttons */
            .no-print {
              display: none !important;
            }
          }
        `}} />

        {/* Outer Frame Wrapper */}
        <motion.div 
          id="resume-modal-shell"
          initial={{ opacity: 0, scale: 0.98, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.98, y: 20 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="bg-[#0b0b0b] border border-white/10 w-full max-w-4xl h-full sm:h-[90vh] flex flex-col rounded-none sm:rounded-sm overflow-hidden shadow-2xl relative"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header Action bar - No print */}
          <div className="no-print bg-[#111111] border-b border-white/10 px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4 z-20">
            <div className="flex items-center gap-3 w-full md:w-auto">
              <FileCheck className="w-5 h-5 text-[#00F5D4]" />
              <div className="text-left">
                <span className="font-mono text-[9px] text-[#A0A0A0] tracking-widest uppercase font-bold">DIGITAL RESUME PANEL v2.0</span>
                <h3 className="font-display font-black text-sm text-white tracking-widest uppercase leading-none">
                  MUKESH_N_GONDANE.pdf
                </h3>
              </div>
            </div>

            {/* Keyword Search Control */}
            <div className="relative flex items-center w-full md:w-64">
              <Search className="absolute left-3 w-3.5 h-3.5 text-zinc-500" />
              <input 
                type="text" 
                placeholder="Search keywords / skills..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-1.5 bg-[#050505] border border-white/10 rounded-sm text-xs font-mono text-white placeholder-zinc-500 focus:outline-none focus:border-[#00F5D4] transition-all"
              />
              {searchTerm && (
                <button 
                  onClick={() => setSearchTerm('')} 
                  className="absolute right-3 text-zinc-500 hover:text-white font-mono text-xs"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Print and Close controls */}
            <div className="flex items-center gap-3 w-full md:w-auto justify-end">
              <button
                onClick={handlePrint}
                className="px-4 py-2 bg-white hover:bg-[#00F5D4] text-black text-[10px] font-display font-black tracking-widest uppercase flex items-center gap-2 rounded-sm transition-colors cursor-pointer"
                title="Print resume page directly"
              >
                <Printer className="w-4 h-4" /> PRINT CODES
              </button>
              <button
                onClick={onClose}
                className="p-2 border border-white/10 rounded-sm hover:border-[#00F5D4] hover:bg-white/5 text-zinc-400 hover:text-[#00F5D4] transition-colors cursor-pointer"
                aria-label="Close Resume"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Core Scrollable Resume Layout */}
          <div 
            id="resume-print-content"
            ref={resumeRef}
            className="flex-1 overflow-y-auto px-6 sm:px-12 py-10 bg-white text-zinc-800 selection:bg-[#00F5D4]/30 selection:text-zinc-900"
          >
            {/* Header Document segment */}
            <div className="text-center pb-8 border-b-2 border-zinc-900 flex flex-col items-center">
              <h1 className="font-display font-black text-3xl sm:text-4xl text-zinc-900 uppercase tracking-tight leading-none mb-2">
                Mukesh Nandkishor Gondane
              </h1>
              
              <p className="font-sans text-xs font-semibold text-zinc-600 tracking-wider uppercase mb-4 flex flex-wrap justify-center items-center gap-2">
                <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-zinc-800" /> Amravati, Maharashtra, India</span>
                <span className="text-zinc-300">|</span>
                <button 
                  onClick={() => handleCopy('+919356409884', 'Phone')}
                  className="hover:text-zinc-900 transition-colors flex items-center gap-1 cursor-pointer"
                  title="Click to copy phone number"
                >
                  <Phone className="w-3.5 h-3.5" /> +91 93564 09884
                </button>
                <span className="text-zinc-300">|</span>
                <button 
                  onClick={() => handleCopy('mukeshgondane40@gmail.com', 'Email')}
                  className="hover:text-zinc-900 transition-colors flex items-center gap-1 cursor-pointer underline decoration-dotted"
                  title="Click to copy email"
                >
                  <Mail className="w-3.5 h-3.5" /> mukeshgondane40@gmail.com
                </button>
              </p>

              {/* Dynamic Notification Bubble for clipboard actions */}
              <AnimatePresence>
                {copiedText && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="no-print bg-zinc-900 text-white font-mono text-[9px] px-3 py-1 rounded-full mb-3"
                  >
                    Copied {copiedText} to clipboard!
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Online Social Anchors */}
              <div className="flex items-center gap-4 text-xs font-mono font-bold uppercase tracking-wider text-zinc-700">
                <a 
                  href="https://linkedin.com/in/mukesh-gondane" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="hover:text-zinc-900 flex items-center gap-1.5 transition-colors pb-0.5 border-b border-zinc-200 hover:border-zinc-900"
                >
                  <Linkedin className="w-3.5 h-3.5" /> linkedin.com/in/mukesh-gondane
                </a>
                <span className="text-zinc-300">/</span>
                <a 
                  href="https://github.com/Mukesh-coder" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="hover:text-zinc-900 flex items-center gap-1.5 transition-colors pb-0.5 border-b border-zinc-200 hover:border-zinc-900"
                >
                  <Github className="w-3.5 h-3.5" /> github.com/Mukesh-coder
                </a>
              </div>
            </div>

            {/* Professional Summary */}
            <div className="py-6 border-b border-zinc-200">
              <h2 className="font-display font-black text-sm tracking-widest text-zinc-900 uppercase border-l-3 border-zinc-900 pl-3 mb-3 flex items-center gap-2">
                <FileText className="w-4 h-4 text-zinc-900" /> PROFESSIONAL SUMMARY
              </h2>
              <p className="font-sans text-xs md:text-[13px] text-zinc-600 leading-relaxed text-left text-justify">
                {highlightText(
                  "Results-driven Full-Stack Software Developer with 2+ years of hands-on experience architecting and delivering scalable web and mobile applications using the MERN Stack (MongoDB, Express.js, React.js, Node.js), Laravel, and React Native. Demonstrated track record of building enterprise-grade RESTful APIs, inventory management platforms, and cross-platform mobile applications from the ground up. Adept at implementing secure authentication systems (JWT, RBAC), optimizing database performance, and delivering production-ready code in fast-paced Agile environments. Passionate about clean architecture, maintainable codebases, and high-impact engineering solutions."
                )}
              </p>
            </div>

            {/* Detailed technical skills block */}
            <div className="py-6 border-b border-zinc-200">
              <h2 className="font-display font-black text-sm tracking-widest text-zinc-900 uppercase border-l-3 border-zinc-900 pl-3 mb-4 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-zinc-900" /> TECHNICAL SKILLS
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3.5 text-left text-xs font-sans">
                <div className="flex flex-col gap-1">
                  <span className="font-bold text-zinc-800 uppercase tracking-wider text-[11px] font-mono">Languages</span>
                  <span className="text-zinc-600">{highlightText("JavaScript (ES6+), PHP, Python, Java, HTML, CSS")}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-bold text-zinc-800 uppercase tracking-wider text-[11px] font-mono">Frontend Architecture</span>
                  <span className="text-zinc-600">{highlightText("React.js, React Native, TypeScript, Tailwind CSS, Responsive UI/UX Design")}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-bold text-zinc-800 uppercase tracking-wider text-[11px] font-mono">Backend Systems</span>
                  <span className="text-zinc-600">{highlightText("Node.js, Express.js, Laravel, RESTful API Development, MVC Architecture")}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-bold text-zinc-800 uppercase tracking-wider text-[11px] font-mono">Databases</span>
                  <span className="text-zinc-600">{highlightText("MongoDB, MySQL, SQL Query Optimization, RDBMS Design")}</span>
                </div>
                <div className="flex flex-col gap-1 col-span-1 md:col-span-2">
                  <span className="font-bold text-zinc-800 uppercase tracking-wider text-[11px] font-mono">Tools & Methodologies</span>
                  <span className="text-zinc-600">{highlightText("Jira, Manual Testing, Git, GitHub, Postman, XAMPP, Unit Testing, Api Testing")}</span>
                </div>
                <div className="flex flex-col gap-1 col-span-1 md:col-span-2">
                  <span className="font-bold text-zinc-800 uppercase tracking-wider text-[11px] font-mono">AI Ecosystems & Tools</span>
                  <span className="text-zinc-600">{highlightText("Windsurf, Claude AI, Google AI Studio, Google Stitch, Lovable, Cursor, Trae")}</span>
                </div>
              </div>
            </div>

            {/* Professional Experience */}
            <div className="py-6 border-b border-zinc-200 text-left">
              <h2 className="font-display font-black text-sm tracking-widest text-zinc-900 uppercase border-l-3 border-zinc-900 pl-3 mb-4 flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-zinc-900" /> PROFESSIONAL EXPERIENCE
              </h2>

              <div className="space-y-6">
                {/* Job 1 */}
                <div>
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1 mb-2">
                    <div>
                      <h3 className="font-display font-black text-sm text-zinc-900 uppercase">
                        {highlightText("Vertipride Solution Pvt Ltd")}
                      </h3>
                      <p className="font-sans text-xs italic text-zinc-600">Software Developer</p>
                    </div>
                    <div className="text-left sm:text-right font-mono text-[10px] text-zinc-600">
                      <p className="font-semibold uppercase">Amravati, India</p>
                      <p>Jun 2025 -- Present</p>
                    </div>
                  </div>
                  <ul className="list-disc pl-5 space-y-1.5 text-xs text-zinc-600 font-sans leading-relaxed">
                    <li>{highlightText("Architect and deliver scalable, responsive web applications using the MERN Stack (MongoDB, Express.js, React.js, Node.js) and Laravel framework, serving 500+ concurrent users.")}</li>
                    <li>{highlightText("Design, develop, and maintain enterprise-grade RESTful APIs consumed by internal dashboards and third-party integrations, reducing API response latency by 30%.")}</li>
                    <li>{highlightText("Implement robust authentication and authorization systems using JWT and Role-Based Access Control (RBAC), eliminating unauthorized access incidents across all production applications.")}</li>
                  </ul>
                </div>

                {/* Job 2 */}
                <div>
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1 mb-2">
                    <div>
                      <h3 className="font-display font-black text-sm text-zinc-900 uppercase">
                        {highlightText("DRGIT&R")}
                      </h3>
                      <p className="font-sans text-xs italic text-zinc-600">Web Developer Intern</p>
                    </div>
                    <div className="text-left sm:text-right font-mono text-[10px] text-zinc-600">
                      <p className="font-semibold uppercase">Amravati, India</p>
                      <p>Mar 2024 -- May 2025</p>
                    </div>
                  </div>
                  <ul className="list-disc pl-5 space-y-1.5 text-xs text-zinc-600 font-sans leading-relaxed">
                    <li>{highlightText("Designed, developed, and maintained the institutional web portal serving 1,000+ students and faculty members, improving system uptime and daily active engagement.")}</li>
                    <li>{highlightText("Contributed to full-stack feature development (frontend and backend) using modern web technologies, delivering 10+ new modules across two academic semesters.")}</li>
                    <li>{highlightText("Improved website responsiveness, load performance, and cross-browser compatibility, resulting in a measurable increase in overall engagement.")}</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Key Projects */}
            <div className="py-6 border-b border-zinc-200 text-left">
              <h2 className="font-display font-black text-sm tracking-widest text-zinc-900 uppercase border-l-3 border-zinc-900 pl-3 mb-4 flex items-center gap-2">
                <Award className="w-4 h-4 text-zinc-900" /> KEY PROJECTS
              </h2>

              <div className="space-y-6">
                {/* Project 1 */}
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <h3 className="font-display font-black text-xs text-zinc-900 uppercase">
                      {highlightText("HYPE Shoe Inventory & Store Management System")} <span className="text-[10px] text-zinc-400 font-mono font-normal">| MERN Stack</span>
                    </h3>
                    <span className="font-mono text-[10px] text-zinc-500 font-bold">2024</span>
                  </div>
                  <ul className="list-disc pl-5 space-y-1 text-xs text-zinc-600 font-sans leading-relaxed">
                    <li>{highlightText("Engineered a full-stack, multi-store inventory and retail management platform processing 1,000+ daily transactions across product catalog, stock tracking, billing, and sales reporting modules.")}</li>
                    <li>{highlightText("Designed and implemented a suite of RESTful APIs using Node.js and Express.js supporting real-time inventory synchronization across multiple store locations.")}</li>
                    <li>{highlightText("Built an analytics-rich admin dashboard in React.js with store performance KPIs, low-stock alerts, and sales trend visualizations, reducing reporting time by 60%.")}</li>
                    <li>{highlightText("Integrated JWT-based authentication and granular RBAC, ensuring secure, role-segmented access for store managers, cashiers, and administrators.")}</li>
                    <li>{highlightText("Optimized MongoDB aggregation pipelines and indexing strategies, improving dashboard query performance by 45% under production load.")}</li>
                  </ul>
                </div>

                {/* Project 2 */}
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <h3 className="font-display font-black text-xs text-zinc-900 uppercase">
                      {highlightText("HYPE Mobile Application")} <span className="text-[10px] text-zinc-400 font-mono font-normal">| React Native, Node.js</span>
                    </h3>
                    <span className="font-mono text-[10px] text-zinc-500 font-bold">2024</span>
                  </div>
                  <ul className="list-disc pl-5 space-y-1 text-xs text-zinc-600 font-sans leading-relaxed">
                    <li>{highlightText("Developed a cross-platform mobile application (Android & iOS) using React Native, delivering feature parity with the web platform and maintaining a 4.5+ star UX rating.")}</li>
                    <li>{highlightText("Integrated RESTful backend APIs for real-time inventory updates and order management, reducing stock discrepancy incidents by 35%.")}</li>
                    <li>{highlightText("Built reusable, responsive UI components following atomic design principles, reducing UI development time by 40% for subsequent feature additions.")}</li>
                    <li>{highlightText("Implemented push notification support for low-stock alerts and order status updates, improving operational response time for store staff.")}</li>
                    <li>{highlightText("Conducted systematic testing and debugging cycles, achieving 98% crash-free sessions on both Android and iOS platforms at launch.")}</li>
                  </ul>
                </div>

                {/* Project 3 */}
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <h3 className="font-display font-black text-xs text-zinc-900 uppercase">
                      {highlightText("MSXPortal -- Academy ERP System")} <span className="text-[10px] text-zinc-400 font-mono font-normal">| Laravel, MySQL</span>
                    </h3>
                    <span className="font-mono text-[10px] text-zinc-500 font-bold">2023 -- 2024</span>
                  </div>
                  <ul className="list-disc pl-5 space-y-1 text-xs text-zinc-600 font-sans leading-relaxed">
                    <li>{highlightText("Developed a comprehensive ERP solution encompassing course management, student enrollment tracking, attendance, and fee management modules for an educational institution with 500+ students.")}</li>
                    <li>{highlightText("Implemented a multi-tier RBAC system (Super Admin, Faculty, Student) enforcing strict data access policies across all ERP modules.")}</li>
                    <li>{highlightText("Designed and normalized a MySQL relational database schema, and optimized complex multi-join queries, reducing report generation time by 50%.")}</li>
                    <li>{highlightText("Built responsive admin and student-facing panels in Laravel Blade, automating academic workflows and reducing manual administrative effort by 70%.")}</li>
                  </ul>
                </div>

                {/* Project 4 */}
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <h3 className="font-display font-black text-xs text-zinc-900 uppercase">
                      {highlightText("VideoMeet -- Enterprise Video Conferencing Platform")} <span className="text-[10px] text-zinc-400 font-mono font-normal">| React.js, Node.js</span>
                    </h3>
                    <span className="font-mono text-[10px] text-zinc-500 font-bold">2024</span>
                  </div>
                  <ul className="list-disc pl-5 space-y-1 text-xs text-zinc-600 font-sans leading-relaxed">
                    <li>{highlightText("Developed a real-time multi-user video conferencing platform using React.js and Node.js, supporting concurrent multi-party sessions with low-latency audio/video communication.")}</li>
                    <li>{highlightText("Integrated secure session management and user authentication, ensuring private, authenticated meeting rooms with end-to-end session integrity.")}</li>
                    <li>{highlightText("Designed a responsive meeting management dashboard with controls for participant management, screen sharing, and session recording.")}</li>
                    <li>{highlightText("Optimized backend API integrations and implemented WebSocket-based real-time communication, achieving sub-200ms latency for core interactions.")}</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Education */}
            <div className="py-6 border-b border-zinc-200 text-left">
              <h2 className="font-display font-black text-sm tracking-widest text-zinc-900 uppercase border-l-3 border-zinc-900 pl-3 mb-4 flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-zinc-900" /> EDUCATION
              </h2>

              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1 text-xs">
                <div>
                  <h3 className="font-display font-black text-zinc-900 uppercase">
                    {highlightText("Sant Gadge Baba Amravati University")}
                  </h3>
                  <p className="text-zinc-600 font-semibold italic">B.E. in Computer Science & Engineering</p>
                  <p className="text-zinc-500 mt-1 max-w-xl">
                    Relevant Coursework: {highlightText("Data Structures & Algorithms, SQL Databases, Software Engineering, Computer Networks, Operating Systems.")}
                  </p>
                </div>
                <div className="text-left sm:text-right font-mono text-[10px] text-zinc-600">
                  <p className="font-semibold uppercase">Amravati, India</p>
                  <p className="font-bold">2021 -- 2025</p>
                  <div className="mt-1 px-2.5 py-0.5 bg-zinc-100 rounded-sm font-bold text-zinc-800 tracking-wider">
                    CGPA: 8.2 / 10.0
                  </div>
                </div>
              </div>
            </div>

            {/* Certifications list */}
            <div className="py-6 border-b border-zinc-200 text-left">
              <h2 className="font-display font-black text-sm tracking-widest text-zinc-900 uppercase border-l-3 border-zinc-900 pl-3 mb-4 flex items-center gap-2">
                <Check className="w-4 h-4 text-zinc-900" /> VERIFIED CERTIFICATIONS
              </h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
                <div className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-900 mt-1.5" />
                  <div className="flex flex-col">
                    <span className="font-bold text-zinc-800">{highlightText("Microsoft Azure Fundamentals (AZ-900)")}</span>
                    <span className="text-zinc-500 text-[11px]">Microsoft // 2024</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-900 mt-1.5" />
                  <div className="flex flex-col">
                    <span className="font-bold text-zinc-800">{highlightText("Advanced Software Engineering")}</span>
                    <span className="text-zinc-500 text-[11px]">Walmart Global Tech // 2024</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-900 mt-1.5" />
                  <div className="flex flex-col">
                    <span className="font-bold text-zinc-800">{highlightText("React Development")}</span>
                    <span className="text-zinc-500 text-[11px]">Great Learning // 2023</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-900 mt-1.5" />
                  <div className="flex flex-col">
                    <span className="font-bold text-zinc-800">{highlightText("Flipkart Grid 2.0 Hackathon")}</span>
                    <span className="text-zinc-500 text-[11px]">Flipkart (Participant) // 2024</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Achievements & Highlights */}
            <div className="pt-6 text-left">
              <h2 className="font-display font-black text-sm tracking-widest text-zinc-900 uppercase border-l-3 border-zinc-900 pl-3 mb-4 flex items-center gap-2">
                <Award className="w-4 h-4 text-zinc-900" /> ACHIEVEMENTS & HIGHLIGHTS
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-xs text-zinc-600 font-sans leading-relaxed">
                <li>{highlightText("Built and deployed 4 production-grade applications independently, spanning web, mobile, and enterprise platforms -- all delivered on schedule with zero critical post-launch bugs.")}</li>
                <li>{highlightText("Achieved Microsoft Azure Fundamentals (AZ-900) certification, demonstrating proficiency in cloud architecture, services, and deployment models.")}</li>
                <li>{highlightText("Recognized for consistently writing clean, maintainable code with comprehensive documentation; adopted as coding standard reference within the intern team at DRGIT&R.")}</li>
                <li>{highlightText("Actively engages with modern AI-assisted development systems (Windsurf, Cursor, Claude AI, Lovable, Trae) to optimize engineering velocity.")}</li>
              </ul>
            </div>

          </div>

          {/* Bottom action bar - no-print */}
          <div className="no-print bg-[#111111] border-t border-white/10 px-6 py-4 flex justify-between items-center z-20">
            <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest font-black">
              System: Secure Document Terminal Ready
            </span>
            <div className="flex gap-2">
              <a 
                href="mailto:mukeshgondane40@gmail.com"
                className="px-4 py-2 bg-white/5 border border-white/10 hover:border-white/30 text-white text-[10px] font-display font-black tracking-widest uppercase flex items-center gap-1.5 rounded-sm transition-all"
              >
                <Send className="w-3 text-[#00F5D4]" /> Hire Mukesh
              </a>
              <button 
                onClick={onClose}
                className="px-4 py-2 bg-white hover:bg-[#00F5D4] border border-transparent text-black text-[10px] font-display font-black tracking-widest uppercase rounded-sm transition-colors cursor-pointer"
              >
                DISMISS RECORD
              </button>
            </div>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}

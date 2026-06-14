import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Award,
  ShieldCheck,
  Cpu,
  Trophy,
  X,
  ExternalLink,
  FileCheck2,
  QrCode,
  Calendar,
  Bookmark,
  BadgeCheck
} from 'lucide-react';
import { CERTIFICATIONS } from '../data';

// Custom rich credential assets and metadata details
const CERT_PREVIEWS: Record<string, {
  imageUrl: string;
  credentialId: string;
  skillsVerified: string[];
  description: string;
  signature: string;
  badgeHex: string;
  themeColor: string;
}> = {
  'cert-1': {
    imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop',
    credentialId: 'MS-AZ900-983574-G',
    skillsVerified: ['Cloud Infrastructure', 'Azure Active Directory', 'Network Security', 'SLA & Pricing', 'Governance & Compliance'],
    description: 'Demonstrated fundamental understanding of core cloud services, primary cloud architectures, scalability/high availability, and operational compliance features within Microsoft Azure environments.',
    signature: 'Satya Nadela (Simulated Validation)',
    badgeHex: 'VERIFIED-AZ-900 // BLUE-NODE',
    themeColor: '#00F5D4' // cyan
  },
  'cert-2': {
    imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop',
    credentialId: 'WALMART-ASE-2024-91F',
    skillsVerified: ['System Design', 'Production Refactoring', 'Data Structures & OOP', 'Microservices', 'Unit Testing Orchestration'],
    description: 'Completed corporate soft-engineering benchmarks covering clean-code standards, scalable data flow optimization, multi-layered service components, and robust fault-tolerant refactoring schemes.',
    signature: 'Tech Director (Simulated Stamp)',
    badgeHex: 'WALMART-SWE-AD // SECURE',
    themeColor: '#7B61FF' // purple
  },
  'cert-3': {
    imageUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=800&auto=format&fit=crop',
    credentialId: 'REACT-MASTERY-72A99-D',
    skillsVerified: ['React Hooks & Context', 'State Management Middleware', 'Virtual DOM profiling', 'Rendering Optimization'],
    description: 'Proven capabilities building rich modern single page applications, caching asynchronous response objects, resolving state stale loops, and establishing high performance mobile and desktop viewport frames.',
    signature: 'Lead Instructor (Simulated Signature)',
    badgeHex: 'RDM-WEB-DEV // STABLE',
    themeColor: '#00F5D4' // cyan
  },
  'cert-4': {
    imageUrl: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=800&auto=format&fit=crop',
    credentialId: 'FLIPKART-GRID-2024-HACK-8',
    skillsVerified: ['Distributed Queuing', 'E-commerce Logistics Logic', 'High Throughput Storage', 'Rapid System MVP'],
    description: 'Engaged in solving Flipkart engineering problems under the GRID flagship challenge, deploying localized web/logistic prototypes capable of answering intensive stress diagnostics.',
    signature: 'Flipkart Grid Panel (Simulated Seal)',
    badgeHex: 'GRID-HACK-FIN // NATIONAL',
    themeColor: '#7B61FF' // purple
  }
};

export default function Certifications() {
  const [selectedCertId, setSelectedCertId] = useState<string | null>(null);

  // Keyboard navigation for accessibility: Escape key dismisses modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCertId(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Control body scrolling when modal is open
  useEffect(() => {
    if (selectedCertId) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedCertId]);

  const renderBadge = (badgeAccent: string) => {
    switch (badgeAccent) {
      case 'cyan':
        return (
          <div className="w-10 h-10 rounded-sm bg-white/5 flex items-center justify-center border border-white/10">
            <ShieldCheck className="w-5 h-5 text-[#00F5D4]" />
          </div>
        );
      case 'purple':
        return (
          <div className="w-10 h-10 rounded-sm bg-white/5 flex items-center justify-center border border-white/10">
            <Cpu className="w-5 h-5 text-[#7B61FF]" />
          </div>
        );
      case 'rose':
      default:
        return (
          <div className="w-10 h-10 rounded-sm bg-white/5 flex items-center justify-center border border-white/10">
            <Trophy className="w-5 h-5 text-[#7B61FF]" />
          </div>
        );
    }
  };

  const activeCert = CERTIFICATIONS.find(c => c.id === selectedCertId);
  const activePreview = selectedCertId ? CERT_PREVIEWS[selectedCertId] : null;

  return (
    <section
      id="certifications"
      className="relative py-24 md:px-12 px-6 overflow-hidden border-t border-white/5 bg-[#050505]"
    >
      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section Header */}
        <div className="flex flex-col items-start text-left mb-14">
          <span className="font-mono text-xs text-[#00F5D4] tracking-widest uppercase mb-2">05 // CREDENTIALS</span>
          <div className="w-12 h-[2px] bg-[#00F5D4] mb-4" />
          <h2 className="font-display font-black text-4xl md:text-6xl text-white tracking-tighter uppercase leading-none">CERTIFICATS <span className="text-[#A0A0A0]">TRAINING</span>
          </h2>
        </div>

        {/* Certifications Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.id}
              onClick={() => setSelectedCertId(cert.id)}
              className="relative bg-[#111111]/70 rounded-sm p-6 border border-white/10 hover:border-[#00F5D4]/40 hover:bg-[#111111] overflow-hidden transition-all duration-300 cursor-pointer flex flex-col justify-between items-start gap-6 group hover:translate-y-[-2px]"
              id={`cert-card-${cert.id}`}
            >
              {/* Premium Slide-over Shine Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />

              {/* Card top badge */}
              <div className="flex justify-between items-start w-full">
                {renderBadge(cert.badgeAccent)}
                <span className="font-mono text-[9px] text-[#A0A0A0] tracking-wider font-bold">
                  {cert.date} // SECURE
                </span>
              </div>

              {/* Credentials text blocks */}
              <div className="flex flex-col gap-1.5 text-left w-full mt-2">
                <span className="font-mono text-[8px] text-[#A0A0A0] tracking-widest uppercase font-bold">
                  Issuer: {cert.issuer}
                </span>
                <span className="font-display font-black text-sm text-white group-hover:text-[#00F5D4] transition-colors duration-250 leading-snug uppercase">
                  {cert.title}
                </span>
              </div>

              {/* Micro decoration activation layout */}
              <div className="flex justify-between items-center w-full mt-2 border-t border-white/5 pt-4">
                <span className="font-mono text-[8px] text-zinc-500 uppercase tracking-widest font-bold group-hover:text-white transition-colors">
                  VALIDATE NODE
                </span>
                <ExternalLink className="w-3.5 h-3.5 text-zinc-500 group-hover:text-[#00F5D4] transition-colors duration-200" />
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Interactive Modal Popup */}
      <AnimatePresence>
        {selectedCertId && activeCert && activePreview && (
          <div
            id="cert-modal-backdrop"
            className="fixed inset-0 bg-[#020202]/95 backdrop-blur-md z-[99999] flex items-center justify-center p-4 md:p-6 overflow-y-auto"
            onClick={() => setSelectedCertId(null)}
          >
            {/* Close Button */}
            <button
              id="cert-modal-close-outer"
              onClick={() => setSelectedCertId(null)}
              className="absolute top-4 right-4 md:top-8 md:right-8 p-3 rounded-full bg-white/5 border border-white/10 text-white hover:bg-[#00F5D4] hover:text-black hover:border-transparent transition-all duration-200 z-[100000] cursor-pointer"
              aria-label="Close Preview"
            >
              <X className="w-5 h-5" />
            </button>

            <motion.div
              id="cert-modal-card"
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="bg-[#0b0b0b] border border-white/15 max-w-5xl w-full rounded-sm overflow-hidden shadow-2xl relative grid grid-cols-1 lg:grid-cols-12 gap-0 text-left"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Left Column: Official Authentically-designed Digital Certificate Frame */}
              <div className="lg:col-span-7 bg-[#050505] p-6 sm:p-10 flex flex-col justify-between items-stretch border-b lg:border-b-0 lg:border-r border-white/10 relative overflow-hidden min-h-[360px] md:min-h-[440px]">

                {/* Tech vector background grid overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

                {/* Visual ambient accent glow */}
                <div
                  className="absolute pointer-events-none blur-[100px] opacity-20 w-48 h-48 rounded-full -top-10 -left-10"
                  style={{ backgroundColor: activePreview.themeColor }}
                />

                {/* Certificate Frame Border */}
                <div className="absolute inset-4 border border-white/10 rounded-sm pointer-events-none flex flex-col justify-between p-4" />

                {/* Header info */}
                <div className="relative z-10 flex justify-between items-center mt-3 mx-3">
                  <div className="flex items-center gap-2">
                    <FileCheck2 className="w-4 h-4" style={{ color: activePreview.themeColor }} />
                    <span className="font-mono text-[8px] text-zinc-500 uppercase tracking-widest font-black">
                      VERIFIED REPOSITORY NODE
                    </span>
                  </div>
                  <div className="px-2 py-0.5 border rounded-sm font-mono text-[7px] font-black uppercase tracking-widest bg-white/5" style={{ borderColor: `${activePreview.themeColor}35`, color: activePreview.themeColor }}>
                    CERTIFICATE v1.0
                  </div>
                </div>

                {/* Core Document Body info */}
                <div className="relative z-10 space-y-4 my-8 md:my-10 mx-3">
                  <div className="space-y-1">
                    <h4 className="font-mono text-[8px] text-[#A0A0A0] tracking-widest uppercase font-bold">
                      OFFICIAL DOCUMENTATION OF CREDENTIAL
                    </h4>
                    <h3 className="font-display font-black text-2xl sm:text-3xl text-white tracking-widest uppercase leading-none">
                      CERTIFICATE <span className="text-zinc-500">OF</span> ACHIEVEMENT
                    </h3>
                  </div>

                  <p className="font-mono text-[9px] text-zinc-500 uppercase tracking-wider leading-relaxed">
                    THIS SECURE CONTAINER PROUDLY ATTESTS THAT CLIENT NODE
                  </p>

                  <h1 className="font-display font-black text-3xl sm:text-4xl text-white uppercase tracking-tight selection:bg-white select-all">
                    MUKESH GONDANE
                  </h1>

                  <p className="font-sans text-xs text-[#A0A0A0] leading-relaxed max-w-md font-light">
                    has successfully solved all technical compliance assessments, demonstrated absolute core engineering competence, and met all verified benchmarks for the credential:
                  </p>

                  <div className="py-3 border-y border-white/10 flex items-center gap-3">
                    <BadgeCheck className="w-5 h-5 flex-shrink-0" style={{ color: activePreview.themeColor }} />
                    <span className="font-display font-black text-[15px] sm:text-lg text-white uppercase leading-tight tracking-tight">
                      {activeCert.title}
                    </span>
                  </div>
                </div>

                {/* Certificate Footer Stamp + Hex verification keys */}
                <div className="relative z-10 flex flex-wrap justify-between items-end gap-4 mt-auto mx-3 mb-3">
                  <div className="flex flex-col gap-0.5">
                    <span className="font-mono text-[7px] text-zinc-600 uppercase tracking-wider font-bold">Credential Signature</span>
                    <span className="font-mono text-[9px] text-[#A0A0A0] italic font-semibold">{activePreview.signature}</span>
                    <div className="w-24 h-[1px] bg-white/10 mt-1" />
                  </div>

                  {/* Simulated Secure Security Seal */}
                  <div className="flex items-center gap-3 bg-[#111111] p-2 border border-white/10 rounded-sm">
                    <QrCode className="w-7 h-7 text-zinc-300" />
                    <div className="flex flex-col text-left">
                      <span className="font-mono text-[7px] text-zinc-500 uppercase tracking-widest leading-none font-bold">HASH VALID</span>
                      <span className="font-mono text-[7px] text-zinc-300 tracking-wider leading-none font-bold mt-1 uppercase">
                        {activePreview.credentialId.substring(0, 14)}...
                      </span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Right Column: Advanced Metadata control console */}
              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between items-stretch gap-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Award className="w-4 h-4 text-[#00F5D4]" />
                    <span className="font-mono text-[9px] text-[#00F5D4] tracking-widest uppercase font-bold">
                      VERIFICATION RECORD
                    </span>
                  </div>

                  <h2 className="font-display font-black text-2xl sm:text-3xl text-white uppercase tracking-tight leading-tighter mb-4">
                    CREDENTIAL <span className="text-[#A0A0A0]">PROFILE</span>
                  </h2>

                  <div className="space-y-4">
                    {/* Visual context cover photograph */}
                    <div className="relative aspect-video w-full rounded-sm overflow-hidden border border-white/10 bg-[#050505]">
                      <img
                        src={activePreview.imageUrl}
                        alt="Context visualization"
                        className="w-full h-full object-cover filter brightness-85 saturate-[0.65]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-65" />
                      <div className="absolute bottom-2 left-2 bg-[#050505] border border-white/15 px-2 py-0.5 font-mono text-[7px] text-zinc-400 rounded-sm tracking-wider font-bold">
                        CONTEXT SCREEN
                      </div>
                    </div>

                    {/* Metadata attributes */}
                    <div className="grid grid-cols-2 gap-4 border-y border-white/10 py-4 font-mono">
                      <div className="flex flex-col gap-1">
                        <span className="text-[8px] text-zinc-500 uppercase tracking-widest font-bold">ISSUING BODY</span>
                        <span className="text-xs text-white font-black uppercase tracking-tight">{activeCert.issuer}</span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-[8px] text-zinc-500 uppercase tracking-widest font-bold">DATE VALIDATED</span>
                        <span className="text-xs text-white font-black uppercase tracking-tight">{activeCert.date || '2024'}</span>
                      </div>
                    </div>

                    {/* Credential ID tag */}
                    <div className="bg-[#050505] p-3 border border-white/5 rounded-sm flex justify-between items-center">
                      <div className="flex flex-col">
                        <span className="font-mono text-[7px] text-zinc-500 uppercase tracking-widest font-bold">SECURE ID</span>
                        <span className="font-mono text-[10px] text-white font-semibold select-all">
                          {activePreview.credentialId}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 px-2.5 py-1 bg-[#00F5D4]/10 border border-[#00F5D4]/20 rounded-sm">
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00F5D4] opacity-75" />
                          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#00F5D4]" />
                        </span>
                        <span className="font-mono text-[8px] text-[#00F5D4] tracking-widest font-bold uppercase">
                          VERIFIED
                        </span>
                      </div>
                    </div>

                    {/* Skills verified list */}
                    <div className="flex flex-col gap-1.5 text-left">
                      <span className="font-mono text-[8px] text-zinc-500 uppercase tracking-widest font-bold">SKILLS DEMONSTRATED</span>
                      <div className="flex flex-wrap gap-1.5">
                        {activePreview.skillsVerified.map((sk) => (
                          <span
                            key={sk}
                            className="bg-white/5 border border-white/10 px-2 py-0.5 rounded-sm text-[8px] font-mono font-semibold text-zinc-300 uppercase tracking-wider"
                          >
                            {sk}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Detailed description text */}
                    <div className="flex flex-col gap-1 text-left">
                      <span className="font-mono text-[8px] text-zinc-500 uppercase tracking-widest font-bold">MODULE SYLLABUS OUTLINE</span>
                      <p className="text-xs text-zinc-400 font-sans leading-relaxed font-light">
                        {activePreview.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Dismiss key actions */}
                <div className="flex gap-3 mt-4">
                  <button
                    onClick={() => {
                      alert(`Opening external verification portal at credentials registry. Secure ID token mapped: ${activePreview.credentialId}`);
                    }}
                    className="flex-1 py-3 border border-white/10 hover:border-white/30 bg-white/5 hover:bg-white/10 text-[9px] font-display font-black uppercase tracking-widest text-white flex items-center justify-center gap-2 rounded-sm transition-all cursor-pointer"
                  >
                    Launch Registry <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setSelectedCertId(null)}
                    className="px-6 py-3 bg-white text-black hover:bg-[#00F5D4] text-[9px] font-display font-black uppercase tracking-widest rounded-sm transition-colors cursor-pointer"
                  >
                    DISMISS
                  </button>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

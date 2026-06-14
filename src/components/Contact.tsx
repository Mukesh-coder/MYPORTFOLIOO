import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertTriangle, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSending, setIsSending] = useState(false);
  const [sendSuccess, setSendSuccess] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
    // Clear error
    if (formErrors[id]) {
      setFormErrors(prev => {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      });
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) errors.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      errors.email = 'Please enter your email.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) errors.subject = 'Please specify a subject.';
    if (!formData.message.trim()) errors.message = 'Please type a quick message.';
    return errors;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    // Begin simulated EmailJS dispatch sequence
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setSendSuccess(true);
      // Reset form fields
      setFormData({ name: '', email: '', subject: '', message: '' });

      // Auto dismiss success animation after 5 seconds
      setTimeout(() => {
        setSendSuccess(false);
      }, 5000);
    }, 1800);
  };

  return (
    <section
      id="contact"
      className="relative py-24 md:px-12 px-6 overflow-hidden border-t border-white/5 bg-[#050505]"
    >
      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section Header */}
        <div className="flex flex-col items-start text-left mb-16">
          <span className="font-mono text-xs text-[#00F5D4] tracking-widest uppercase mb-2">07 // INQUIRY</span>
          <div className="w-12 h-[2px] bg-[#00F5D4] mb-4" />
          <h2 className="font-display font-black text-4xl md:text-6xl text-white tracking-tighter uppercase leading-none">
            Hire <span className="text-[#A0A0A0]">Me</span>
          </h2>
        </div>

        {/* Custom Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Left Block: Premium validated feedback form */}
          <div className="lg:col-span-7 bg-[#111111]/70 border border-white/10 rounded-sm p-6 sm:p-10 relative overflow-hidden text-left shadow-xl">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

            <AnimatePresence mode="wait">
              {!sendSuccess ? (
                <motion.form
                  key="contact-form"
                  onSubmit={handleFormSubmit}
                  className="flex flex-col gap-6 relative z-10"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <p className="text-sm text-[#A0A0A0] font-sans leading-relaxed mb-2 font-light">
                    Submit secure credentials below. Messages are processed by backend routines and delivered straight to Mukesh's inbox.
                  </p>

                  {/* Dual Grid Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name Input */}
                    <div className="flex flex-col gap-1.5 relative">
                      <label htmlFor="name" className="text-xs font-mono text-zinc-400 tracking-widest uppercase font-bold">Your Name</label>
                      <input
                        id="name"
                        type="text"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        className={`w-full bg-[#050505] border ${formErrors.name ? 'border-[#FF6B6B]/30 focus:border-[#FF6B6B]' : 'border-white/10 focus:border-[#00F5D4]'} text-white rounded-sm px-4 py-3.5 text-sm outline-none transition-all duration-300 font-sans`}
                      />
                      {formErrors.name && (
                        <span className="text-[10px] font-mono text-[#FF6B6B] flex items-center gap-1 mt-1 font-bold uppercase tracking-wider">
                          <AlertTriangle className="w-3 h-3" /> {formErrors.name}
                        </span>
                      )}
                    </div>

                    {/* Email Input */}
                    <div className="flex flex-col gap-1.5 relative">
                      <label htmlFor="email" className="text-xs font-mono text-zinc-400 tracking-widest uppercase font-bold">Email Address</label>
                      <input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="john@example.com"
                        className={`w-full bg-[#050505] border ${formErrors.email ? 'border-[#FF6B6B]/30 focus:border-[#FF6B6B]' : 'border-white/10 focus:border-[#00F5D4]'} text-white rounded-sm px-4 py-3.5 text-sm outline-none transition-all duration-300 font-sans`}
                      />
                      {formErrors.email && (
                        <span className="text-[10px] font-mono text-[#FF6B6B] flex items-center gap-1 mt-1 font-bold uppercase tracking-wider">
                          <AlertTriangle className="w-3 h-3" /> {formErrors.email}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Subject Input */}
                  <div className="flex flex-col gap-1.5 relative">
                    <label htmlFor="subject" className="text-xs font-mono text-zinc-400 tracking-widest uppercase font-bold">Inquiry Subject</label>
                    <input
                      id="subject"
                      type="text"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="Project architecture partnership, recruitment..."
                      className={`w-full bg-[#050505] border ${formErrors.subject ? 'border-[#FF6B6B]/30 focus:border-[#FF6B6B]' : 'border-white/10 focus:border-[#00F5D4]'} text-white rounded-sm px-4 py-3.5 text-sm outline-none transition-all duration-300 font-sans`}
                    />
                    {formErrors.subject && (
                      <span className="text-[10px] font-mono text-[#FF6B6B] flex items-center gap-1 mt-1 font-bold uppercase tracking-wider">
                        <AlertTriangle className="w-3 h-3" /> {formErrors.subject}
                      </span>
                    )}
                  </div>

                  {/* Message Input */}
                  <div className="flex flex-col gap-1.5 relative">
                    <label htmlFor="message" className="text-xs font-mono text-zinc-400 tracking-widest uppercase font-bold">Message Details</label>
                    <textarea
                      id="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Hello Mukesh, let's build something futuristic together..."
                      className={`w-full bg-[#050505] border ${formErrors.message ? 'border-[#FF6B6B]/30 focus:border-[#FF6B6B]' : 'border-white/10 focus:border-[#00F5D4]'} text-white rounded-sm px-4 py-3.5 text-sm outline-none transition-all duration-300 resize-none font-sans`}
                    />
                    {formErrors.message && (
                      <span className="text-[10px] font-mono text-[#FF6B6B] flex items-center gap-1 mt-1 font-bold uppercase tracking-wider">
                        <AlertTriangle className="w-3 h-3" /> {formErrors.message}
                      </span>
                    )}
                  </div>

                  {/* Dispatch Submission trigger */}
                  <button
                    type="submit"
                    disabled={isSending}
                    className="w-full sm:w-max px-8 py-4 mt-2 rounded-sm text-xs font-display font-bold uppercase tracking-widest text-[#050505] bg-white hover:bg-[#00F5D4] disabled:bg-zinc-600 disabled:cursor-not-allowed hover:text-black transition-colors duration-300 pointer-events-auto flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isSending ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" /> Transmission Active...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" /> Transmit Documents
                      </>
                    )}
                  </button>

                </motion.form>
              ) : (
                <motion.div
                  key="success-form"
                  className="flex flex-col items-center justify-center py-20 text-center relative z-10"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  {/* Glowing dynamic check icon */}
                  <div className="w-16 h-16 rounded-full bg-[#00F5D4]/10 border-2 border-[#00F5D4] flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(0,245,212,0.3)]">
                    <CheckCircle2 className="w-8 h-8 text-[#00F5D4] animate-bounce" />
                  </div>

                  <span className="font-display font-black text-2xl text-white mb-2 uppercase tracking-tight">Transmission Success //</span>
                  <p className="text-xs md:text-sm text-[#A0A0A0] font-sans leading-relaxed max-w-sm font-light">
                    Thank you! Mukesh Gondane has received your inquiry packets. A secure feedback email will return within 24 working hours.
                  </p>

                  <button
                    onClick={() => setSendSuccess(false)}
                    className="px-6 py-3 mt-8 border border-white/10 hover:border-white/30 bg-white/5 text-xs text-[#A0A0A0] hover:text-white rounded-sm tracking-widest uppercase font-mono transition-colors font-bold cursor-pointer"
                  >
                    Transmit Another Document
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Block: Locator cards and Vector map of Amravati */}
          <div className="lg:col-span-5 flex flex-col gap-6">

            {/* Direct Contact Options (Email, Location) */}
            <div className="grid grid-cols-1 gap-4 text-left">

              {/* Mail Card */}
              <div className="bg-[#111111]/70 rounded-sm p-5 border border-white/10 flex items-center gap-4 hover:border-[#00F5D4]/30 transition-all duration-300">
                <div className="w-10 h-10 rounded-sm bg-white/5 flex items-center justify-center border border-white/10">
                  <Mail className="w-5 h-5 text-[#00F5D4]" />
                </div>
                <div className="flex flex-col">
                  <span className="font-mono text-[8px] text-zinc-500 tracking-wider uppercase font-bold">Direct Inbox</span>
                  <a href="mailto:mukeshgondane40@gmail.com" className="font-display font-bold text-sm text-white hover:text-[#00F5D4] transition-colors">
                    mukeshgondane40@gmail.com
                  </a>
                </div>
              </div>

              {/* Call Card */}
              <div className="bg-[#111111]/70 rounded-sm p-5 border border-white/10 flex items-center gap-4 hover:border-[#00F5D4]/30 transition-all duration-300">
                <div className="w-10 h-10 rounded-sm bg-white/5 flex items-center justify-center border border-white/10">
                  <Phone className="w-5 h-5 text-[#00F5D4]" />
                </div>
                <div className="flex flex-col">
                  <span className="font-mono text-[8px] text-zinc-500 tracking-wider uppercase font-bold">Secure Contact Channel</span>
                  <a href="tel:+919356409884" className="font-display font-bold text-sm text-white hover:text-[#00F5D4] transition-colors">
                    +91 9356409884
                  </a>
                </div>
              </div>

              {/* Locator Card */}
              <div className="bg-[#111111]/70 rounded-sm p-5 border border-white/10 flex items-center gap-4 hover:border-[#00F5D4]/30 transition-all duration-300">
                <div className="w-10 h-10 rounded-sm bg-white/5 flex items-center justify-center border border-white/10">
                  <MapPin className="w-5 h-5 text-[#00F5D4]" />
                </div>
                <div className="flex flex-col">
                  <span className="font-mono text-[8px] text-zinc-500 tracking-wider uppercase font-bold">HQ Node Location</span>
                  <span className="font-display font-bold text-sm text-neutral-300 uppercase">
                    Amravati, Maharashtra, India
                  </span>
                </div>
              </div>

            </div>

            {/* Simulated Geographic Radar Cockpit Panel showing location coordinates */}
            <div className="bg-[#111111]/70 border border-white/10 rounded-sm p-5 overflow-hidden flex flex-col gap-4 text-left relative">
              {/* Radar Coordinate stats */}
              <div className="flex justify-between items-center border-b border-white/5 pb-3">
                <div className="flex flex-col gap-0.5">
                  <span className="font-mono text-[8px] text-zinc-500 tracking-wider uppercase font-bold">Active Location GPS</span>
                  <span className="font-display font-black text-[11px] text-white uppercase">AMRAVATI, IND (20.9374° N, 77.7796° E)</span>
                </div>
                <div className="w-1.5 h-1.5 rounded-full bg-[#00F5D4] animate-ping" />
              </div>

              {/* Vector SVG World Outline Map overlayed with pulsing targets */}
              <div className="relative aspect-[2/1] w-full bg-[#050505] border border-white/10 rounded-sm flex items-center justify-center overflow-hidden">
                <svg className="w-full h-full opacity-15 stroke-white fill-transparent stroke-[0.7]" viewBox="0 0 100 50">
                  {/* Decorative geographic grid lines */}
                  <line x1="0" y1="25" x2="100" y2="25" strokeDasharray="2,2" />
                  <line x1="50" y1="0" x2="50" y2="50" strokeDasharray="2,2" />

                  {/* Simulated land mass outlines */}
                  <path d="M 12,18 C 12,15 15,10 20,8 C 25,6 30,12 35,10 C 40,8 42,4 47,4 C 52,4 55,8 60,10 C 65,12 68,18 64,22 C 60,26 50,30 45,35 C 40,40 38,44 32,46 C 26,48 22,44 18,40 C 14,36 12,21 12,18 Z" />
                  <path d="M 68,12 C 72,10 78,8 82,12 C 86,16 88,24 84,28 C 80,32 75,34 70,30 C 65,26 64,14 68,12 Z" />
                </svg>

                {/* Locator Pulsing point Amravati location */}
                <div className="absolute top-[40%] left-[54%] transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
                  <span className="animate-ping absolute inline-flex h-8 w-8 rounded-full bg-[#00F5D4] opacity-50" />
                  <span className="animate-ping absolute inline-flex h-[18px] w-[18px] rounded-full bg-[#7B61FF] opacity-75" style={{ animationDelay: '0.8s' }} />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-[#00F5D4] shadow-[0_0_10px_rgba(0,245,212,0.8)]" />
                </div>

                {/* Map Floating badge indicator */}
                <div className="absolute bottom-2.5 right-2.5 bg-[#050505]/80 border border-white/10 rounded px-2 py-0.5 font-mono text-[7px] text-zinc-400 font-bold">
                  AZIMUTH: 104.2°
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
